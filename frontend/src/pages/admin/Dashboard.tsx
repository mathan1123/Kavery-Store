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
import {
  localizeCategoryName,
  localizeOrderStatus,
  localizeProductName,
  tx
} from '../../utils/localization';

export function Dashboard() {
  const { adminProducts, categories, orders, orderSummary, customers, locale } = useStore();
  useSeo(tx(locale, 'Dashboard — Kavery Stores Admin', 'முகப்பு — காவேரி ஸ்டோர்ஸ் நிர்வாகம்'));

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
      label: tx(locale, 'Total Sales Revenue', 'மொத்த விற்பனை வருவாய்'),
      value: formatPrice(totalRevenue),
      href: '/admin/orders',
      bg: 'bg-[#ECFDF5] border-[#D1FAE5]',
      iconBg: 'bg-emerald-500 text-white',
      icon: BanknoteIcon
    },
    {
      label: tx(locale, 'Total Orders', 'மொத்த ஆர்டர்கள்'),
      value: String(totalOrders),
      href: '/admin/orders',
      bg: 'bg-[#EFF6FF] border-[#DBEAFE]',
      iconBg: 'bg-blue-500 text-white',
      icon: ShoppingCartIcon
    },
    {
      label: tx(locale, 'In Stock Products', 'இருப்பில் உள்ள பொருட்கள்'),
      value: String(inStockCount),
      href: '/admin/inventory?filter=in',
      bg: 'bg-[#FFF7ED] border-[#FFEDD5]',
      iconBg: 'bg-amber-500 text-white',
      icon: PackageIcon
    },
    {
      label: tx(locale, 'Out of Stock / Hidden', 'இருப்பு இல்லை / மறைக்கப்பட்டது'),
      value: String(outOrUnpublishedCount),
      href: '/admin/inventory?filter=out',
      bg: 'bg-[#FEF2F2] border-[#FEE2E2]',
      iconBg: 'bg-rose-500 text-white',
      icon: AlertCircleIcon
    },
    {
      label: tx(locale, 'Waiting Confirmation', 'உறுதிக்காக காத்திருப்பு'),
      value: String(pendingCount),
      href: '/admin/orders?status=Pending',
      bg: 'bg-[#FFFBEB] border-[#FEF3C7]',
      iconBg: 'bg-orange-500 text-white',
      icon: ClockIcon
    },
    {
      label: tx(locale, 'Confirmed & Packed', 'உறுதி & பேக் செய்யப்பட்டது'),
      value: String(confirmedPackedCount),
      href: '/admin/orders?status=ConfirmedPacked',
      bg: 'bg-[#ECFEFF] border-[#CFFAFE]',
      iconBg: 'bg-cyan-600 text-white',
      icon: PackageCheckIcon
    },
    {
      label: tx(locale, 'Dispatched Orders', 'அனுப்பப்பட்ட ஆர்டர்கள்'),
      value: String(dispatchedCount),
      href: '/admin/orders?status=Dispatched',
      bg: 'bg-[#EEF2FF] border-[#E0E7FF]',
      iconBg: 'bg-indigo-500 text-white',
      icon: TruckIcon
    },
    {
      label: tx(locale, 'Delivered & Customers', 'வழங்கப்பட்டது & வாடிக்கையாளர்கள்'),
      value: `${deliveredCount} / ${customers.length}`,
      href: '/admin/orders?status=Delivered',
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
          <h1 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
            {tx(locale, 'Dashboard', 'நிர்வாக முகப்பு')}
          </h1>
          <p className="text-xs text-slate-500">
            {tx(locale, 'dashboard', 'முகப்பு')} /{' '}
            <span className="font-semibold text-emerald-700">{tx(locale, 'reports & overview', 'அறிக்கைகள் & கண்ணோட்டம்')}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/admin/inventory"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-emerald-500 sm:px-3.5"
          >
            {tx(locale, 'Update Stock', 'இருப்பைப் புதுப்பி')}
          </Link>
          <Link
            to="/admin/products/new"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 sm:px-3.5"
          >
            <PlusIcon className="h-3.5 w-3.5" /> {tx(locale, 'Add Product', 'பொருள் சேர்')}
          </Link>
        </div>
      </div>

      {/* 8 Pastel KPI Summary Cards (2 rows of 4 matching eMart) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((card) => (
          <Link
            key={card.label}
            to={card.href}
            className={`flex items-center justify-between rounded-xl border p-4 shadow-sm ${card.bg}`}
          >
            <div>
              <p className="font-display text-2xl font-extrabold text-slate-900">{card.value}</p>
              <p className="mt-1 text-xs font-medium text-slate-600">{card.label}</p>
            </div>
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-sm ${card.iconBg}`}>
              <card.icon className="h-5 w-5" />
            </span>
          </Link>
        ))}
      </div>

      {/* Sales & Order Status Bar Chart Card (eMart style) */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              {tx(locale, 'Order & Payment Summary', 'ஆர்டர் & கட்டணச் சுருக்கம்')}
            </h2>
            <p className="text-xs text-slate-500">
              {tx(locale, 'Live breakdown across fulfilment stages', 'வழங்கல் நிலைகளின் நேரடி விவரம்')}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-600" /> {tx(locale, 'Cash on Delivery', 'டெலிவரியில் பணம்')}:{' '}
              {orderSummary?.codOrders ?? 0}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> {tx(locale, 'Online Payment', 'ஆன்லைன் கட்டணம்')}:{' '}
              {orderSummary?.onlineOrders ?? 0}
            </span>
            <Link to="/admin/customers" className="inline-flex items-center gap-1.5 hover:text-emerald-700">
              <UsersIcon className="h-3.5 w-3.5 text-slate-400" /> {tx(locale, 'Customers', 'வாடிக்கையாளர்கள்')}: {customers.length}
            </Link>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto pb-1">
          <div className="min-w-[440px] sm:min-w-0">
            <div className="grid h-44 grid-cols-6 items-end gap-2 border-b border-slate-200 px-1 pb-2 sm:gap-4 sm:px-2">
              {statusBars.map((b) => {
                const pct = Math.max(10, Math.round((b.count / maxBarCount) * 100));
                return (
                  <Link
                    key={b.status}
                    to={`/admin/orders?status=${b.status}`}
                    className="flex h-full flex-col items-center justify-end gap-2 rounded-t-md transition-opacity hover:opacity-75"
                  >
                    <span className="text-xs font-bold text-slate-700">{b.count}</span>
                    <div className="flex w-full max-w-[36px] flex-1 items-end rounded-t-md bg-slate-100">
                      <div
                        className="w-full rounded-t-md bg-gradient-to-t from-blue-600 to-sky-400 transition-all duration-300"
                        style={{ height: `${b.count === 0 ? 6 : pct}%` }}
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
            <div className="mt-2 grid grid-cols-6 gap-2 px-1 text-center text-[10px] font-semibold text-slate-500 sm:gap-4 sm:px-2 sm:text-[11px]">
              {statusBars.map((b) => (
                <span key={b.status} className="truncate">
                  {localizeOrderStatus(b.status, locale)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Bottom Tables matching eMart */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Recent Orders Table */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-900">{tx(locale, 'Recent Orders', 'சமீபத்திய ஆர்டர்கள்')}</h2>
            <Link to="/admin/orders" className="text-xs font-semibold text-emerald-700 hover:underline">
              {tx(locale, 'View all →', 'அனைத்தையும் பார் →')}
            </Link>
          </div>
          {orders.length === 0 ? (
            <p className="mt-6 text-center text-xs text-slate-500">
              {tx(locale, 'No customer orders recorded yet.', 'இன்னும் வாடிக்கையாளர் ஆர்டர்கள் எதுவும் இல்லை.')}
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-xs">
                <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-400">
                  <tr>
                    <th className="pb-2.5">{tx(locale, 'Order', 'ஆர்டர்')}</th>
                    <th className="pb-2.5">{tx(locale, 'Customer', 'வாடிக்கையாளர்')}</th>
                    <th className="pb-2.5">{tx(locale, 'Total', 'மொத்தம்')}</th>
                    <th className="pb-2.5 text-right">{tx(locale, 'Status', 'நிலை')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.slice(0, 5).map((o) => (
                    <tr key={o.id}>
                      <td className="py-3 font-bold text-slate-800">
                        <Link to="/admin/orders" className="hover:text-emerald-700 hover:underline">
                          {o.orderNumber}
                        </Link>
                      </td>
                      <td className="py-3 text-slate-600">
                        {o.customerName}
                        <span className="block text-[10px] text-slate-400">{formatDate(o.createdAt, locale)}</span>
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
            <h2 className="font-display text-base font-bold text-slate-900">
              {tx(locale, 'Stock & Availability Watch', 'இருப்பு & கிடைக்கும் நிலை கண்காணிப்பு')}
            </h2>
            <Link to="/admin/inventory?filter=out" className="text-xs font-semibold text-emerald-700 hover:underline">
              {tx(locale, 'Manage stock →', 'இருப்பை நிர்வகி →')}
            </Link>
          </div>
          {stockWatch.length === 0 ? (
            <p className="mt-6 text-center text-xs text-slate-500">
              {tx(
                locale,
                `All ${adminProducts.length} products are priced, in stock and published.`,
                `அனைத்து ${adminProducts.length} பொருட்களும் விலை நிர்ணயிக்கப்பட்டு, இருப்பில் வெளியிடப்பட்டுள்ளன.`
              )}
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-xs">
                <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-400">
                  <tr>
                    <th className="pb-2.5">{tx(locale, 'Product', 'பொருள்')}</th>
                    <th className="pb-2.5">{tx(locale, 'Category', 'வகை')}</th>
                    <th className="pb-2.5">{tx(locale, 'Rate', 'விலை')}</th>
                    <th className="pb-2.5 text-right">{tx(locale, 'Status', 'நிலை')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {stockWatch.map((p) => {
                    const catObj = categories.find((c) => c.slug === p.category);
                    const catName = localizeCategoryName(catObj?.slug || p.category, locale, catObj?.name || p.category);
                    return (
                      <tr key={p.id}>
                        <td className="py-3 font-semibold text-slate-800">{localizeProductName(p.id, p.name, locale)}</td>
                        <td className="py-3 text-slate-500">{catName}</td>
                        <td className="py-3 font-semibold text-slate-900">{formatPrice(p.price)}</td>
                        <td className="py-3 text-right">
                          <Link
                            to="/admin/inventory?filter=out"
                            className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 hover:bg-amber-200"
                          >
                            {p.price <= 0 ? tx(locale, 'Unpriced', 'விலையில்லை') : tx(locale, 'Out / Hidden', 'இருப்பில்லை / மறை')}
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
