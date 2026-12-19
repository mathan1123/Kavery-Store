import { useState } from 'react';
import { toast } from 'sonner';
import { useStore } from '../../contexts/StoreContext';
import { apiRequest } from '../../lib/api';
import { formatDate, formatPrice } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { useSeo } from '../../utils/seo';
import { localizeCustomerStatus, tx } from '../../utils/localization';
import type { Order } from '../../types/store';

export function AdminCustomers() {
  const { customers, updateCustomerStatus, locale } = useStore();
  useSeo(tx(locale, 'Customers — Admin', 'வாடிக்கையாளர்கள் — நிர்வாகம்'));
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [customerOrders, setCustomerOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  const viewHistory = async (id: string, name: string) => {
    setSelectedName(name);
    setLoadingOrders(true);
    try {
      const list = await apiRequest<Order[]>(`/customers/${id}/orders`);
      setCustomerOrders(list);
    } catch {
      toast.error(tx(locale, 'Could not load customer purchase history', 'வாடிக்கையாளர் கொள்முதல் வரலாற்றை ஏற்ற முடியவில்லை'));
      setCustomerOrders([]);
    } finally {
      setLoadingOrders(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
          {tx(locale, 'Customer Management', 'வாடிக்கையாளர் மேலாண்மை')} ({customers.length})
        </h1>
        <p className="text-xs text-slate-500">
          {tx(locale, 'dashboard', 'முகப்பு')} /{' '}
          <span className="font-semibold text-emerald-700">{tx(locale, 'customers', 'வாடிக்கையாளர்கள்')}</span>
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="border-b border-line bg-canvas text-xs uppercase text-muted">
                <tr>
                  <th className="px-4 py-3">{tx(locale, 'Customer', 'வாடிக்கையாளர்')}</th>
                  <th className="px-4 py-3">{tx(locale, 'Orders', 'ஆர்டர்கள்')}</th>
                  <th className="px-4 py-3">{tx(locale, 'Total spent', 'மொத்த செலவு')}</th>
                  <th className="px-4 py-3">{tx(locale, 'Status', 'நிலை')}</th>
                  <th className="px-4 py-3 text-right">{tx(locale, 'Actions', 'செயல்கள்')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {customers.map((c) => (
                  <tr key={c.id} className="hover:bg-canvas/50">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-ink">{c.name}</p>
                      <p className="text-xs text-muted">
                        {c.email} {c.phone ? `· ${c.phone}` : ''}
                      </p>
                    </td>
                    <td className="px-4 py-3 align-middle whitespace-nowrap font-medium">{c.orderCount}</td>
                    <td className="px-4 py-3 align-middle whitespace-nowrap font-semibold">{formatPrice(c.totalSpent)}</td>
                    <td className="px-4 py-3 align-middle whitespace-nowrap text-xs">
                      <span
                        className={`rounded-full px-2.5 py-1 font-semibold ${
                          c.status === 'blocked' ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-900'
                        }`}
                      >
                        {localizeCustomerStatus(c.status, locale)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => viewHistory(c.id, c.name)}
                          className="rounded-full border border-line px-3 py-1 text-xs font-semibold hover:border-brand"
                        >
                          {tx(locale, 'History', 'வரலாறு')}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateCustomerStatus(c.id, c.status === 'blocked' ? 'active' : 'blocked')
                          }
                          className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-muted hover:text-ink"
                        >
                          {c.status === 'blocked' ? tx(locale, 'Activate', 'செயல்படுத்து') : tx(locale, 'Block', 'தடு')}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {customers.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-sm text-muted">
                      {tx(locale, 'No registered customers found.', 'பதிவு செய்யப்பட்ட வாடிக்கையாளர்கள் எவரும் இல்லை.')}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <section className="rounded-2xl border border-line bg-surface p-5 shadow-soft self-start">
          <h2 className="font-display text-base font-bold">
            {selectedName
              ? tx(locale, `${selectedName} — Purchase history`, `${selectedName} — கொள்முதல் வரலாறு`)
              : tx(locale, 'Select a customer', 'வாடிக்கையாளரைத் தேர்ந்தெடுக்கவும்')}
          </h2>
          {!selectedName ? (
            <p className="mt-2 text-xs text-muted">
              {tx(
                locale,
                'Click "History" on any customer to view their past orders.',
                'கடந்த ஆர்டர்களைப் பார்க்க எந்த வாடிக்கையாளருக்கும் "வரலாறு" என்பதைக் கிளிக் செய்யவும்.'
              )}
            </p>
          ) : loadingOrders ? (
            <p className="mt-4 text-xs text-muted">{tx(locale, 'Loading orders...', 'ஆர்டர்கள் ஏற்றப்படுகின்றன...')}</p>
          ) : customerOrders.length === 0 ? (
            <p className="mt-4 text-xs text-muted">
              {tx(locale, 'This customer has not placed any orders yet.', 'இந்த வாடிக்கையாளர் இன்னும் ஆர்டர்கள் எதுவும் செய்யவில்லை.')}
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-line text-sm">
              {customerOrders.map((o) => (
                <li key={o._id || o.id} className="py-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-brand-strong">{o.orderNumber}</span>
                    <StatusBadge status={o.status} />
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    {formatDate(o.createdAt, locale)} · {o.items.length} {tx(locale, 'item(s)', 'பொருட்கள்')} · {formatPrice(o.total)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
