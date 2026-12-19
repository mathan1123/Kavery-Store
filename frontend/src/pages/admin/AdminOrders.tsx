import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { useStore } from '../../contexts/StoreContext';
import { formatDate, formatPrice } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { useSeo } from '../../utils/seo';
import {
  localizeOrderStatus,
  localizePaymentMethod,
  localizePaymentStatus,
  localizeProductName,
  localizeVariantLabel,
  tx
} from '../../utils/localization';
import type { OrderStatus } from '../../types/store';

const ORDER_STATUSES: OrderStatus[] = [
  'Pending',
  'Confirmed',
  'Packed',
  'Dispatched',
  'Delivered',
  'Cancelled'
];

export function AdminOrders() {
  const { orders, updateOrderStatus, locale } = useStore();
  useSeo(tx(locale, 'Orders — Admin', 'ஆர்டர்கள் — நிர்வாகம்'));
  const [searchParams, setSearchParams] = useSearchParams();
  const initialStatus = searchParams.get('status');
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus | 'ConfirmedPacked'>(
    initialStatus === 'ConfirmedPacked' || ORDER_STATUSES.includes(initialStatus as OrderStatus)
      ? (initialStatus as 'all' | OrderStatus | 'ConfirmedPacked')
      : 'all'
  );
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const filtered = orders.filter((o) =>
    statusFilter === 'all'
      ? true
      : statusFilter === 'ConfirmedPacked'
        ? o.status === 'Confirmed' || o.status === 'Packed'
        : o.status === statusFilter
  );

  const changeStatusFilter = (next: 'all' | OrderStatus | 'ConfirmedPacked') => {
    setStatusFilter(next);
    const params = new URLSearchParams(searchParams);
    if (next === 'all') params.delete('status');
    else params.set('status', next);
    setSearchParams(params);
  };

  const handleStatusChange = async (orderId: string, nextStatus: OrderStatus) => {
    setUpdatingId(orderId);
    try {
      await updateOrderStatus(orderId, nextStatus);
      toast.success(
        tx(
          locale,
          `Order ${orderId} updated to ${nextStatus}`,
          `ஆர்டர் ${orderId} நிலை "${localizeOrderStatus(nextStatus, locale)}" எனப் புதுப்பிக்கப்பட்டது`
        )
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : tx(locale, 'Could not update status', 'நிலையைப் புதுப்பிக்க முடியவில்லை'));
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
            {tx(locale, 'Order Operations', 'ஆர்டர் செயல்பாடுகள்')} ({orders.length})
          </h1>
          <p className="text-xs text-slate-500">
            {tx(locale, 'dashboard', 'முகப்பு')} /{' '}
            <span className="font-semibold text-emerald-700">{tx(locale, 'orders', 'ஆர்டர்கள்')}</span>
          </p>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => changeStatusFilter(e.target.value as 'all' | OrderStatus | 'ConfirmedPacked')}
          className="input h-10 w-full sm:w-auto sm:min-w-[180px]"
        >
          <option value="all">{tx(locale, 'All statuses', 'அனைத்து நிலைகளும்')}</option>
          <option value="ConfirmedPacked">{tx(locale, 'Confirmed & Packed', 'உறுதி & பேக் செய்யப்பட்டது')}</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>
              {localizeOrderStatus(s, locale)}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-line bg-surface p-8 text-center text-sm text-muted shadow-soft">
          {tx(locale, 'No orders match the selected filter.', 'தேர்ந்தெடுத்த வடிப்புக்கு பொருந்தும் ஆர்டர்கள் இல்லை.')}
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((o) => (
            <article key={o.id} className="rounded-2xl border border-line bg-surface p-5 shadow-soft">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-display text-base font-extrabold text-brand-strong">{o.orderNumber}</h2>
                    <StatusBadge status={o.status} />
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    {tx(locale, 'Placed', 'பதிவு')} {formatDate(o.createdAt, locale)} · {localizePaymentMethod(o.payment, locale)} (
                    {localizePaymentStatus(o.paymentStatus, locale)})
                    {o.paymentReference ? ` · ${tx(locale, 'Ref', 'குறிப்பு')}: ${o.paymentReference}` : ''}
                  </p>
                </div>

                <div className="flex w-full items-center gap-2 sm:w-auto">
                  <label htmlFor={`status-${o.id}`} className="shrink-0 text-xs font-semibold text-muted">
                    {tx(locale, 'Status', 'நிலை')}:
                  </label>
                  <select
                    id={`status-${o.id}`}
                    value={o.status}
                    disabled={updatingId === o.id}
                    onChange={(e) => handleStatusChange(o.id, e.target.value as OrderStatus)}
                    className="h-9 flex-1 rounded-lg border border-line bg-canvas px-3 text-xs font-semibold text-ink outline-none focus:border-brand sm:flex-none"
                  >
                    {ORDER_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {localizeOrderStatus(s, locale)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 grid gap-4 text-sm md:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    {tx(locale, 'Customer & Delivery', 'வாடிக்கையாளர் & விநியோகம்')}
                  </p>
                  <p className="mt-1 font-semibold text-ink">{o.customerName}</p>
                  <p className="text-xs text-muted">
                    {o.email} · {o.phone}
                  </p>
                  <p className="mt-1 text-xs text-ink">
                    {o.address}, {o.city} {o.pincode}
                  </p>
                  {o.notes && (
                    <p className="mt-1 text-xs text-amber-800">
                      {tx(locale, 'Note', 'குறிப்பு')}: {o.notes}
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    {tx(locale, 'Ordered Items', 'ஆர்டர் செய்த பொருட்கள்')}
                  </p>
                  <ul className="mt-1 space-y-1 text-xs">
                    {o.items.map((item, idx) => (
                      <li key={idx} className="flex justify-between">
                        <span>
                          {localizeProductName(item.productId, item.name, locale)} ({localizeVariantLabel(item.variantLabel, locale)} × {item.qty})
                        </span>
                        <span className="font-semibold">{formatPrice(item.price * item.qty)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2 flex justify-between border-t border-line pt-2 font-display text-sm font-extrabold">
                    <span>{tx(locale, 'Order total', 'ஆர்டர் மொத்தம்')}</span>
                    <span>{formatPrice(o.total)}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
