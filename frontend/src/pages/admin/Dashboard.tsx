import { Link } from 'react-router-dom';
import {
  AlertCircleIcon,
  BanknoteIcon,
  CheckCircle2Icon,
  ClockIcon,
  PackageCheckIcon,
  PackageIcon,
  PlusIcon,
  ShoppingCartIcon,
  TruckIcon,
  UsersIcon
} from 'lucide-react';
import { useStore } from '../../contexts/StoreContext';
import { formatDate, formatPrice } from '../../utils/format';
import { getTotalStock } from '../../utils/products';
import { StatusBadge } from '../../components/StatusBadge';
import { useSeo } from '../../utils/seo';

export function Dashboard() {
  useSeo('Dashboard — Kavery Stores Admin');
  const { adminProducts, categories, orders, orderSummary, customers } = useStore();

  const totalRevenue =
    orderSummary?.totalRevenue ??
    orders.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0);
  const totalOrders = orderSummary?.totalOrders ?? orders.length;
  const inStockCount = adminProducts.filter((p) => p.published && getTotalStock(p) > 0).length;
  const outOrUnpublishedCount = adminProducts.filter((p) => !p.published || getTotalStock(p) === 0 || p.price <= 0).length;

  const pendingCount = orderSummary?.statusCounts?.Pending ?? orders.filter((o) => o.status === 'Pending').length;
  const confirmedPackedCount =
    (orderSummary?.statusCounts?.Confirmed ?? orders.filter((o) => o.status === 'Confirmed').length) +
    (orderSummary?.statusCounts?.Packed ?? orders.filter((o) => o.status === 'Packed').length);
  const dispatchedCount = orderSummary?.statusCounts?.Dispatched ?? orders.filter((o) => o.status === 'Dispatched').length;
  const deliveredCount = orderSummary?.statusCounts?.Delivered ?? orders.filter((o) => o.status === 'Delivered').length;

  const statusBars = (['Pending', 'Confirmed', 'Packed', 'Dispatched', 'Delivered', 'Cancelled'] as const).map((status) => {
    const count = orderSummary?.statusCounts?.[status] ?? orders.filter((o) => o.status === status).length;
    return { status, count };
  });
  const maxBarCount = Math.max(1, ...statusBars.map((b) => b.count));

  const kpiCards = [
    {
      label: 'Total Sales Revenue',
      value: formatPrice(totalRevenue),
      bg: 'bg-[#ECFDF5] border-[#D1FAE5]',
      iconBg: 'bg-emerald-500 text-white',
      icon: BanknoteIcon
    },
    {
      label: 'Total Orders',
      value: String(totalOrders),
      bg: 'bg-[#EFF6FF] border-[#DBEAFE]',
      iconBg: 'bg-blue-500 text-white',
      icon: ShoppingCartIcon
    },
    {
      label: 'In Stock Products',
      value: String(inStockCount),
      bg: 'bg-[#FFF7ED] border-[#FFEDD5]',
      iconBg: 'bg-amber-500 text-white',
      icon: PackageIcon
    },
    {
      label: 'Out of Stock / Hidden',
      value: String(outOrUnpublishedCount),
      bg: 'bg-[#FEF2F2] border-[#FEE2E2]',
      iconBg: 'bg-rose-500 text-white',
      icon: AlertCircleIcon
    },
    {
      label: 'Waiting Confirmation',
      value: String(pendingCount),
      bg: 'bg-[#FFFBEB] border-[#FEF3C7]',
      iconBg: 'bg-orange-500 text-white',
      icon: ClockIcon
    },
    {
      label: 'Confirmed & Packed',
      value: String(confirmedPackedCount),
      bg: 'bg-[#ECFEFF] border-[#CFFAFE]',
      iconBg: 'bg-cyan-600 text-white',
      icon: PackageCheckIcon
    },
    {
      label: 'Dispatched Orders',
      value: String(dispatchedCount),
      bg: 'bg-[#EEF2FF] border-[#E0E7FF]',
      iconBg: 'bg-indigo-500 text-white',
      icon: TruckIcon
    },
    {
      label: 'Delivered & Customers',
      value: `${deliveredCount} / ${customers.length}`,
      bg: 'bg-[#F0FDF4] border-[#DCFCE7]',
      iconBg: 'bg-green-600 text-white',
      icon: CheckCircle2Icon
    }
  ];

  const stockWatch = adminProducts
    .filter((p) => !p.published || getTotalStock(p) === 0 || p.price === 0)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">Dashboard</h1>
          <p className="text-xs text-slate-500">
            dashboard / <span className="font-semibold text-emerald-700">reports &amp; overview</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/admin/inventory"
            className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-emerald-500"
          >
            Update Stock
          </Link>
          <Link
            to="/admin/products/new"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            <PlusIcon className="h-3.5 w-3.5" /> Add Product
          </Link>
        </div>
      </div>

      {/* 8 Pastel KPI Summary Cards (2 rows of 4 matching eMart) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((card) => (
          <div
            key={card.label}
            className={`flex items-center justify-between rounded-xl border p-4 shadow-sm ${card.bg}`}
          >
            <div>
              <p className="font-display text-2xl font-extrabold text-slate-900">{card.value}</p>
              <p className="mt-1 text-xs font-medium text-slate-600">{card.label}</p>
            </div>
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-sm ${card.iconBg}`}>
              <card.icon className="h-5 w-5" />
            </span>
          </div>
        ))}
      </div>

      {/* Sales & Order Status Bar Chart Card (eMart style) */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">Order &amp; Payment Summary</h2>
            <p className="text-xs text-slate-500">Live breakdown across fulfilment stages</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-600" /> Cash on Delivery: {orderSummary?.codOrders ?? 0}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Online Payment: {orderSummary?.onlineOrders ?? 0}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <UsersIcon className="h-3.5 w-3.5 text-slate-400" /> Customers: {customers.length}
            </span>
          </div>
        </div>

        <div className="mt-6 grid h-44 grid-cols-6 items-end gap-1.5 border-b border-slate-200 px-1 pb-2 sm:gap-4 sm:px-2">
          {statusBars.map((b) => {
            const pct = Math.max(10, Math.round((b.count / maxBarCount) * 100));
            return (
              <div key={b.status} className="flex h-full flex-col items-center justify-end gap-2">
                <span className="text-xs font-bold text-slate-700">{b.count}</span>
                <div className="flex w-full max-w-[36px] flex-1 items-end rounded-t-md bg-slate-100">
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-blue-600 to-sky-400 transition-all duration-300"
                    style={{ height: `${b.count === 0 ? 6 : pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-2 grid grid-cols-6 gap-1.5 px-1 text-center text-[9.5px] font-semibold text-slate-500 sm:gap-4 sm:px-2 sm:text-[11px]">
          {statusBars.map((b) => (
            <span key={b.status} className="truncate">
              {b.status}
            </span>
          ))}
        </div>
      </section>

      {/* Two-Column Bottom Tables matching eMart */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Recent Orders Table */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-900">Recent Orders</h2>
            <Link to="/admin/orders" className="text-xs font-semibold text-emerald-700 hover:underline">
              View all →
            </Link>
          </div>
          {orders.length === 0 ? (
            <p className="mt-6 text-center text-xs text-slate-500">No customer orders recorded yet.</p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-400">
                  <tr>
                    <th className="pb-2.5">Order</th>
                    <th className="pb-2.5">Customer</th>
                    <th className="pb-2.5">Total</th>
                    <th className="pb-2.5 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.slice(0, 5).map((o) => (
                    <tr key={o.id}>
                      <td className="py-3 font-bold text-slate-800">{o.orderNumber}</td>
                      <td className="py-3 text-slate-600">
                        {o.customerName}
                        <span className="block text-[10px] text-slate-400">{formatDate(o.createdAt)}</span>
                      </td>
                      <td className="py-3 font-semibold text-slate-900">{formatPrice(o.total)}</td>
                      <td className="py-3 text-right">
                        <StatusBadge status={o.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Catalogue / Stock Watch Table */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-900">Stock &amp; Availability Watch</h2>
            <Link to="/admin/inventory" className="text-xs font-semibold text-emerald-700 hover:underline">
              Manage stock →
            </Link>
          </div>
          {stockWatch.length === 0 ? (
            <p className="mt-6 text-center text-xs text-slate-500">
              All {adminProducts.length} products are priced, in stock and published.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-400">
                  <tr>
                    <th className="pb-2.5">Product</th>
                    <th className="pb-2.5">Category</th>
                    <th className="pb-2.5">Rate</th>
                    <th className="pb-2.5 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {stockWatch.map((p) => {
                    const catName = categories.find((c) => c.slug === p.category)?.name || p.category;
                    return (
                      <tr key={p.id}>
                        <td className="py-3 font-semibold text-slate-800">{p.name}</td>
                        <td className="py-3 text-slate-500">{catName}</td>
                        <td className="py-3 font-semibold text-slate-900">{formatPrice(p.price)}</td>
                        <td className="py-3 text-right">
                          <Link
                            to={`/admin/products/${p.id}/edit`}
                            className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 hover:bg-amber-200"
                          >
                            {p.price <= 0 ? 'Unpriced' : 'Out / Hidden'}
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
