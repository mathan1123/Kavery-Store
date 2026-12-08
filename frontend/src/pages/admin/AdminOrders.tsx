import { useState } from 'react';
import { toast } from 'sonner';
import { useStore } from '../../contexts/StoreContext';
import { formatDate, formatPrice } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { useSeo } from '../../utils/seo';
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
  useSeo('Orders — Admin');
  const { orders, updateOrderStatus } = useStore();
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const filtered = orders.filter((o) => (statusFilter === 'all' ? true : o.status === statusFilter));

  const handleStatusChange = async (orderId: string, nextStatus: OrderStatus) => {
    setUpdatingId(orderId);
    try {
      await updateOrderStatus(orderId, nextStatus);
      toast.success(`Order ${orderId} updated to ${nextStatus}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not update status');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">Order Operations ({orders.length})</h1>
          <p className="text-xs text-slate-500">dashboard / <span className="font-semibold text-emerald-700">orders</span></p>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | OrderStatus)}
          className="input h-10 w-auto min-w-[180px]"
        >
          <option value="all">All statuses</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-line bg-surface p-8 text-center text-sm text-muted shadow-soft">
          No orders match the selected filter.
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
                    Placed {formatDate(o.createdAt)} · {o.payment} ({o.paymentStatus})
                    {o.paymentReference ? ` · Ref: ${o.paymentReference}` : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <label htmlFor={`status-${o.id}`} className="text-xs font-semibold text-muted">
                    Status:
                  </label>
                  <select
                    id={`status-${o.id}`}
                    value={o.status}
                    disabled={updatingId === o.id}
                    onChange={(e) => handleStatusChange(o.id, e.target.value as OrderStatus)}
                    className="h-9 rounded-lg border border-line bg-canvas px-3 text-xs font-semibold text-ink outline-none focus:border-brand"
                  >
                    {ORDER_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 grid gap-4 text-sm md:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">Customer & Delivery</p>
                  <p className="mt-1 font-semibold text-ink">{o.customerName}</p>
                  <p className="text-xs text-muted">
                    {o.email} · {o.phone}
                  </p>
                  <p className="mt-1 text-xs text-ink">
                    {o.address}, {o.city} {o.pincode}
                  </p>
                  {o.notes && <p className="mt-1 text-xs text-amber-800">Note: {o.notes}</p>}
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">Ordered Items</p>
                  <ul className="mt-1 space-y-1 text-xs">
                    {o.items.map((item, idx) => (
                      <li key={idx} className="flex justify-between">
                        <span>
                          {item.name} ({item.variantLabel} × {item.qty})
                        </span>
                        <span className="font-semibold">{formatPrice(item.price * item.qty)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2 flex justify-between border-t border-line pt-2 font-display text-sm font-extrabold">
                    <span>Order total</span>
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
