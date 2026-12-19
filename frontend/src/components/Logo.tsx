import { Link } from 'react-router-dom';
import { useStore } from '../contexts/StoreContext';
import { localizeStoreName, tx } from '../utils/localization';

export function Logo({ to = '/', light = false }: { to?: string; light?: boolean }) {
  const { locale } = useStore();
  return (
    <Link to={to} className="group inline-flex min-w-0 shrink items-center gap-2 sm:gap-2.5">
      {/* Custom green shopping cart with fresh leaf icon matching the Kavery Stores brand mark */}
      <span
        className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 sm:h-10 sm:w-10 ${
          light ? 'bg-white/10 text-white ring-1 ring-white/20' : 'bg-brand-soft text-brand ring-1 ring-brand/15'
        }`}
      >
        <svg viewBox="0 0 36 36" fill="none" className="h-7 w-7" aria-hidden="true">
          {/* Fresh Leaf springing from cart */}
          <path
            d="M17 6C17 6 24 4.5 27 8.5C29 11.2 26.2 15.5 21 15.5C17.5 15.5 17 11 17 6Z"
            fill={light ? '#74E354' : '#4BB62D'}
          />
          <path
            d="M13 8.5C13 8.5 17.5 7.5 19 10.8C20 13 17.8 15.5 14.8 15C12.8 14.6 13 11.5 13 8.5Z"
            fill={light ? '#A7F392' : '#2E8B22'}
          />
          {/* Cart Frame */}
          <path
            d="M5.5 9.5H9.2L12.4 22.8C12.7 24 13.7 24.8 14.9 24.8H26.8C28 24.8 29 24 29.3 22.8L31.2 14.5H10.5"
            stroke={light ? '#FFFFFF' : '#12501B'}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="15" cy="29.5" r="2.2" fill={light ? '#FFFFFF' : '#12501B'} />
          <circle cx="26" cy="29.5" r="2.2" fill={light ? '#FFFFFF' : '#12501B'} />
        </svg>
      </span>
      <span className={`flex min-w-0 flex-col ${locale === 'ta' ? 'leading-tight' : 'leading-none'}`}>
        <span
          className={`truncate font-display text-[15px] font-extrabold uppercase sm:text-xl ${
            locale === 'ta' ? 'tracking-normal' : 'tracking-tight'
          } ${
            light ? 'text-white' : 'text-brand-strong'
          }`}
        >
          {localizeStoreName(locale)}
        </span>
        <span
          className={`mt-0.5 text-[8px] font-bold uppercase sm:text-[9.5px] ${
            locale === 'ta' ? 'tracking-normal' : 'tracking-[0.08em] sm:tracking-[0.14em]'
          } ${
            light ? 'text-[#8EEB74]' : 'text-brand'
          }`}
        >
          {tx(locale, 'Grocery, Grains & More', 'மளிகை, தானியங்கள் & பிற')}
        </span>
      </span>
    </Link>
  );
}
