import { useState } from 'react';
import { toast } from 'sonner';
import { useStore } from '../../contexts/StoreContext';
import { apiRequest } from '../../lib/api';
import { formatDate, formatPrice } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { useSeo } from '../../utils/seo';
import type { Order } from '../../types/store';

export function AdminCustomers() {
  useSeo('Customers — Admin');
  const { customers, updateCustomerStatus } = useStore();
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
      toast.error('Could not load customer purchase history');
      setCustomerOrders([]);
    } finally {
      setLoadingOrders(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">Customer Management ({customers.length})</h1>
        <p className="text-xs text-slate-500">dashboard / <span className="font-semibold text-emerald-700">customers</span></p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line bg-canvas text-xs uppercase text-muted">
                <tr>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Orders</th>
                  <th className="px-4 py-3">Total spent</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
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
                        {c.status || 'active'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => viewHistory(c.id, c.name)}
                          className="rounded-full border border-line px-3 py-1 text-xs font-semibold hover:border-brand"
                        >
                          History
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateCustomerStatus(c.id, c.status === 'blocked' ? 'active' : 'blocked')
                          }
                          className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-muted hover:text-ink"
                        >
                          {c.status === 'blocked' ? 'Activate' : 'Block'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {customers.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-sm text-muted">
                      No registered customers found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <section className="rounded-2xl border border-line bg-surface p-5 shadow-soft self-start">
          <h2 className="font-display text-base font-bold">
            {selectedName ? `${selectedName} — Purchase history` : 'Select a customer'}
          </h2>
          {!selectedName ? (
            <p className="mt-2 text-xs text-muted">Click "History" on any customer to view their past orders.</p>
          ) : loadingOrders ? (
            <p className="mt-4 text-xs text-muted">Loading orders...</p>
          ) : customerOrders.length === 0 ? (
            <p className="mt-4 text-xs text-muted">This customer has not placed any orders yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-line text-sm">
              {customerOrders.map((o) => (
                <li key={o._id || o.id} className="py-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-brand-strong">{o.orderNumber}</span>
                    <StatusBadge status={o.status} />
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    {formatDate(o.createdAt)} · {o.items.length} item(s) · {formatPrice(o.total)}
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
