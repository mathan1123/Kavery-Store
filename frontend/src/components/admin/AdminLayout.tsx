import React, { Suspense, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BoxesIcon,
  ExternalLinkIcon,
  FolderTreeIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  MegaphoneIcon,
  MenuIcon,
  PackageIcon,
  SearchIcon,
  ShoppingBasketIcon,
  ShoppingCartIcon,
  UsersIcon,
  XIcon
} from 'lucide-react';
import { useStore } from '../../contexts/StoreContext';
import { RouteLoading } from '../RouteLoading';
import { localizeStoreName, tx } from '../../utils/localization';

const navSections: Array<{
  heading: string;
  headingTa: string;
  items: Array<{ to: string; label: string; labelTa: string; icon: React.ElementType; end?: boolean }>;
}> = [
  {
    heading: 'Dashboard',
    headingTa: 'முகப்பு',
    items: [{ to: '/admin', label: 'Reports & Overview', labelTa: 'அறிக்கைகள் & கண்ணோட்டம்', icon: LayoutDashboardIcon, end: true }]
  },
  {
    heading: 'Order Management',
    headingTa: 'ஆர்டர் மேலாண்மை',
    items: [{ to: '/admin/orders', label: 'Orders', labelTa: 'ஆர்டர்கள்', icon: ShoppingCartIcon }]
  },
  {
    heading: 'Catalogue Management',
    headingTa: 'பட்டியல் மேலாண்மை',
    items: [
      { to: '/admin/products', label: 'Products', labelTa: 'பொருட்கள்', icon: PackageIcon },
      { to: '/admin/categories', label: 'Categories', labelTa: 'வகைகள்', icon: FolderTreeIcon },
      { to: '/admin/inventory', label: 'Inventory Controls', labelTa: 'இருப்பு கட்டுப்பாடு', icon: BoxesIcon }
    ]
  },
  {
    heading: 'Content & Offers',
    headingTa: 'உள்ளடக்கம் & சலுகைகள்',
    items: [{ to: '/admin/content', label: 'Banners & Featured', labelTa: 'பேனர்கள் & சிறப்புப் பொருட்கள்', icon: MegaphoneIcon }]
  },
  {
    heading: 'Customer Management',
    headingTa: 'வாடிக்கையாளர் மேலாண்மை',
    items: [{ to: '/admin/customers', label: 'Customers', labelTa: 'வாடிக்கையாளர்கள்', icon: UsersIcon }]
  }
];

export function AdminLayout() {
  const { user, logout, locale, setLocale } = useStore();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    navigate(`/admin/products?q=${encodeURIComponent(searchTerm.trim())}`);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#141A23] text-slate-300">
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
        <Link to="/admin" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-white">
            <ShoppingBasketIcon className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-sm font-extrabold leading-none text-white">{localizeStoreName(locale)}</p>
            <p className="mt-0.5 text-[10px] font-medium text-emerald-400">{tx(locale, 'Admin Panel', 'நிர்வாகப் பலகம்')}</p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
          aria-label={tx(locale, 'Close sidebar', 'பக்கப்பட்டியை மூடு')}
        >
          <XIcon className="h-5 w-5" />
        </button>
      </div>

      <nav aria-label={tx(locale, 'Admin sidebar', 'நிர்வாக பக்கப்பட்டி')} className="flex-1 space-y-5 overflow-y-auto px-3 py-5">
        {navSections.map((section) => (
          <div key={section.heading}>
            <p className="mb-1.5 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              {locale === 'ta' ? section.headingTa : section.heading}
            </p>
            <div className="space-y-0.5">
              {section.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                      isActive
                        ? 'bg-emerald-500/15 text-emerald-400 font-semibold'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  <span>{locale === 'ta' ? item.labelTa : item.label}</span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 p-3">
        <button
          type="button"
          onClick={() => {
            logout();
            navigate('/admin/login');
          }}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-rose-500/15 hover:text-rose-300"
        >
          <LogOutIcon className="h-4 w-4" />
          {tx(locale, 'Sign out', 'வெளியேறு')}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F5F7FA]">
      {/* Fixed-width Dark Sidebar on Desktop */}
      <aside className="hidden w-[250px] shrink-0 lg:block">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="relative z-10 h-full w-64 max-w-[82vw]">{sidebarContent}</div>
        </div>
      )}

      {/* Right Workspace Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 sm:gap-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label={tx(locale, 'Open admin menu', 'நிர்வாக மெனுவைத் திற')}
            >
              <MenuIcon className="h-5 w-5" />
            </button>
            <form onSubmit={handleQuickSearch} className="relative hidden w-64 sm:block md:w-80">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={tx(locale, 'Type to search catalogue...', 'பட்டியலைத் தேட தட்டச்சு செய்க...')}
                className="h-9 w-full rounded-lg border border-slate-200 bg-[#F5F7FA] pl-9 pr-3 text-xs text-slate-800 outline-none focus:border-emerald-500"
              />
            </form>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setLocale(locale === 'en' ? 'ta' : 'en')}
              className="flex h-8 shrink-0 items-center rounded-full border border-slate-200 bg-[#F5F7FA] px-2.5 text-[11px] font-extrabold text-slate-800 transition-colors hover:border-emerald-600 hover:text-emerald-700 sm:px-3"
              aria-label={locale === 'en' ? 'Switch to Tamil' : 'Switch to English'}
              title={locale === 'en' ? 'தமிழ்' : 'English'}
            >
              {locale === 'en' ? 'தமிழ்' : 'English'}
            </button>

            <Link
              to="/"
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:border-emerald-500 hover:text-emerald-700 sm:px-3"
              title={tx(locale, 'View Storefront', 'கடையைப் பார்')}
            >
              <ExternalLinkIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{tx(locale, 'View Storefront', 'கடையைப் பார்')}</span>
            </Link>

            <div className="flex items-center gap-2 border-l border-slate-200 pl-2 sm:gap-2.5 sm:pl-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 font-display text-xs font-bold text-white">
                {(user?.name || 'A').charAt(0).toUpperCase()}
              </div>
              <div className="hidden text-left sm:block">
                <p className="text-xs font-bold leading-tight text-slate-800">{user?.name || tx(locale, 'Store Staff', 'கடை பணியாளர்')}</p>
                <p className="text-[10px] font-medium text-slate-500">{tx(locale, 'Store Admin', 'கடை நிர்வாகி')}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          <Suspense fallback={<RouteLoading />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
