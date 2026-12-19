import { useStore } from '../contexts/StoreContext';
import { localizeOrderStatus } from '../utils/localization';
import type { OrderStatus } from '../types/store';

const statusStyles: Record<OrderStatus, string> = {
  Pending: 'bg-amber-100 text-amber-900',
  Confirmed: 'bg-sky-100 text-sky-900',
  Packed: 'bg-indigo-100 text-indigo-900',
  Dispatched: 'bg-purple-100 text-purple-900',
  Delivered: 'bg-emerald-100 text-emerald-900',
  Cancelled: 'bg-slate-200 text-slate-700'
};

const dotStyles: Record<OrderStatus, string> = {
  Pending: 'bg-amber-600',
  Confirmed: 'bg-sky-600',
  Packed: 'bg-indigo-600',
  Dispatched: 'bg-purple-600',
  Delivered: 'bg-emerald-600',
  Cancelled: 'bg-slate-500'
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  const { locale } = useStore();
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${
        statusStyles[status] || 'bg-slate-100 text-slate-800'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotStyles[status] || 'bg-slate-500'}`} aria-hidden />
      {localizeOrderStatus(status, locale)}
    </span>
  );
}
