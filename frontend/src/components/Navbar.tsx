import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import {
  ChevronDownIcon,
  HeartIcon,
  HomeIcon,
  InfoIcon,
  LogOutIcon,
  MapPinIcon,
  MenuIcon,
  PackageIcon,
  PhoneIcon,
  SearchIcon,
  ShieldCheckIcon,
  ShoppingCartIcon,
  StoreIcon,
  UserIcon,
  XIcon
} from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { localizeCategoryName, localizeStoreAddress, t, tx } from '../utils/localization';
import { Logo } from './Logo';

export function Navbar() {
  const { cartCount, openCartDrawer, closeCartDrawer, user, logout, categories, wishlist, products, locale, setLocale } = useStore();
  const activeCategories = categories.filter((c) => c.active !== false);
  const favoritesCount = products.length
    ? wishlist.filter((id) => products.some((p) => p.id === id)).length
    : wishlist.length;
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const userRef = useRef<HTMLDivElement>(null);
  const shopRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;
      const headerHeight = headerRef.current?.offsetHeight ?? 0;

      if (currentY <= Math.max(headerHeight, 8)) {
        setHeaderVisible(true);
        lastScrollY.current = currentY;
        return;
      }

      if (Math.abs(delta) < 3) return;
      lastScrollY.current = currentY;
      setHeaderVisible(delta < 0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setUserOpen(false);
    setShopOpen(false);
    closeCartDrawer();
  }, [location.pathname, location.search, closeCartDrawer]);

  useEffect(() => {
    if (!userOpen && !shopOpen) return;
    const close = (e: MouseEvent) => {
      if (userRef.current && !userRef.current.contains(e.target as Node)) setUserOpen(false);
      if (shopRef.current && !shopRef.current.contains(e.target as Node)) setShopOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [userOpen, shopOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [menuOpen]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop');
  };

  const navPill = ({ isActive }: { isActive: boolean }) =>
    `inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition-colors xl:px-4 ${
      isActive ? 'bg-[#2A8A21] text-white shadow-sm' : 'text-ink/80 hover:bg-[#E9F7E8] hover:text-[#15571E]'
    }`;

  const drawerItem = ({ isActive }: { isActive: boolean }) =>
    `flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
      isActive ? 'bg-[#E9F7E8] text-[#15571E]' : 'text-ink hover:bg-[#E9F7E8]/70 hover:text-[#15571E]'
    }`;

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 border-b border-line bg-surface shadow-sm transition-transform duration-300 ease-out ${
        headerVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      {/* Top Dark Forest-Green Utility Strip */}
      <div className="bg-[#144D1B] text-white">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-1.5 text-[11px]">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-white/95">
            <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-emerald-300" aria-hidden />
            <span className="truncate">{localizeStoreAddress(locale)}</span>
          </span>
          <div className="hidden items-center text-white/90 sm:flex">
            <span>{tx(locale, 'Cash on Delivery & Online Payment', 'டெலிவரியில் பணம் & ஆன்லைன் கட்டணம்')}</span>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="container-page flex min-h-16 flex-wrap items-center justify-between gap-x-2 gap-y-2 py-2 sm:h-16 sm:flex-nowrap sm:gap-x-3 sm:gap-y-0 sm:py-0 lg:gap-x-4">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex xl:gap-2">
          <NavLink to="/" end className={navPill}>
            {t('home', locale)}
          </NavLink>

          <div className="relative" ref={shopRef}>
            <button
              type="button"
              onClick={() => setShopOpen((o) => !o)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition-colors xl:px-4 ${
                location.pathname === '/shop'
                  ? 'bg-[#2A8A21] text-white shadow-sm'
                  : 'text-ink/80 hover:bg-[#E9F7E8] hover:text-[#15571E]'
              }`}
            >
              {t('shop', locale)} <ChevronDownIcon className="h-3.5 w-3.5" />
            </button>
            <AnimatePresence>
              {shopOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.97 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-11 z-50 w-64 rounded-2xl border border-line bg-surface p-2 shadow-lift"
                >
                  <Link
                    to="/shop"
                    className="block rounded-xl px-3 py-2 text-xs font-bold text-[#15571E] hover:bg-[#E9F7E8]"
                  >
                    {t('allProducts', locale)}
                  </Link>
                  <div className="my-1 h-px bg-line" />
                  {activeCategories.map((c) => (
                      <Link
                        key={c.id}
                        to={`/shop?category=${c.slug}`}
                        className="block rounded-xl px-3 py-2 text-xs font-medium text-ink hover:bg-[#E9F7E8] hover:text-[#15571E]"
                      >
                        {localizeCategoryName(c.slug || c.id || c.name, locale)}
                      </Link>
                    ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/about" className={navPill}>
            {t('about', locale)}
          </NavLink>
          <NavLink to="/contact" className={navPill}>
            {t('contact', locale)}
          </NavLink>
        </nav>

        <div className="flex w-full shrink-0 items-center justify-between gap-1.5 sm:w-auto sm:justify-end sm:gap-2.5">
          <button
            type="button"
            onClick={() => setLocale(locale === 'en' ? 'ta' : 'en')}
            className="flex h-9 items-center rounded-full border border-line bg-canvas px-2.5 text-[11px] font-extrabold text-ink transition-colors hover:border-[#2A8A21] hover:text-[#2A8A21] sm:h-10"
            aria-label={locale === 'en' ? 'Switch to Tamil' : 'Switch to English'}
            title={locale === 'en' ? 'தமிழ்' : 'English'}
          >
            {locale === 'en' ? 'தமிழ்' : 'English'}
          </button>
          <form onSubmit={submit} role="search" className="relative hidden w-48 md:block lg:w-44 xl:w-64">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchPlaceholder', locale)}
              aria-label={t('search', locale)}
              className="h-10 w-full rounded-full border border-line bg-canvas pl-4 pr-10 text-xs text-ink outline-none transition-all placeholder:text-muted focus:border-[#2A8A21] focus:bg-surface focus:ring-4 focus:ring-[#2A8A21]/10"
            />
            <button
              type="submit"
              aria-label={t('search', locale)}
              className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:text-[#2A8A21]"
            >
              <SearchIcon className="h-4 w-4" />
            </button>
          </form>

          <div className="relative" ref={userRef}>
            {user ? (
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => setUserOpen((o) => !o)}
                aria-expanded={userOpen}
                aria-haspopup="menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-[#E9F7E8] font-display text-xs font-bold text-[#15571E] transition-colors hover:bg-[#2A8A21] hover:text-white sm:h-10 sm:w-10"
                aria-label={tx(locale, 'Account menu', 'கணக்கு மெனு')}
              >
                {user.name.charAt(0).toUpperCase()}
              </motion.button>
            ) : (
              <Link
                to="/login"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-[#2A8A21] hover:text-[#2A8A21] sm:h-10 sm:w-10"
                aria-label={t('signIn', locale)}
              >
                <UserIcon className="h-4 w-4" />
              </Link>
            )}

            <AnimatePresence>
              {userOpen && user && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: -6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 top-12 z-50 w-56 origin-top-right rounded-2xl border border-line bg-surface p-1.5 shadow-lift"
                >
                  <div className="px-3 py-2">
                    <p className="truncate text-sm font-semibold">{user.name}</p>
                    <p className="truncate text-xs text-muted">{user.email}</p>
                  </div>
                  <div className="my-1 h-px bg-line" />
                  {user.role === 'admin' ? (
                    <Link to="/admin" role="menuitem" className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-ink hover:bg-[#E9F7E8]">
                      <ShieldCheckIcon className="h-4 w-4 text-muted" /> {t('adminDashboard', locale)}
                    </Link>
                  ) : (
                    <Link to="/account" role="menuitem" className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-ink hover:bg-[#E9F7E8]">
                      <PackageIcon className="h-4 w-4 text-muted" /> {tx(locale, 'My account & orders', 'என் கணக்கு & ஆர்டர்கள்')}
                    </Link>
                  )}
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      logout();
                      navigate('/');
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-ink hover:bg-canvas"
                  >
                    <LogOutIcon className="h-4 w-4 text-muted" /> {t('signOut', locale)}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/favorites"
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-rose-300 hover:text-rose-500 sm:h-10 sm:w-10"
            aria-label={tx(locale, `Saved favorites, ${favoritesCount} items`, `சேமித்த விருப்பங்கள், ${favoritesCount} பொருட்கள்`)}
            title={t('savedFavorites', locale)}
          >
            <HeartIcon className={`h-4 w-4 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
            {favoritesCount > 0 && (
              <motion.span
                key={favoritesCount}
                initial={{ scale: 0.65 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                className="absolute -right-1 -top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white ring-2 ring-surface"
              >
                {favoritesCount > 99 ? '99+' : favoritesCount}
              </motion.span>
            )}
          </Link>

          <button
            type="button"
            onClick={openCartDrawer}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-[#2A8A21] hover:text-[#2A8A21] sm:h-10 sm:w-10"
            aria-label={tx(locale, `Open cart, ${cartCount} items`, `வண்டியைத் திற, ${cartCount} பொருட்கள்`)}
          >
            <ShoppingCartIcon className="h-4 w-4" />
            <motion.span
              key={cartCount}
              initial={{ scale: 0.65 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 20 }}
              className="absolute -right-1 -top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-[#2A8A21] px-1 text-[10px] font-bold text-white ring-2 ring-surface"
            >
              {cartCount > 99 ? '99+' : cartCount}
            </motion.span>
          </button>

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-canvas text-ink lg:hidden sm:h-10 sm:w-10"
            onClick={() => setMenuOpen(true)}
            aria-label={tx(locale, 'Open menu', 'மெனுவைத் திற')}
          >
            <MenuIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="container-page pb-2.5 md:hidden">
        <form onSubmit={submit} role="search" className="relative w-full">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('searchPlaceholder', locale)}
            aria-label={t('search', locale)}
            className="h-10 w-full rounded-full border border-line bg-canvas pl-10 pr-4 text-base text-ink outline-none focus:border-[#2A8A21] sm:text-sm"
          />
        </form>
      </div>

      {createPortal(
        <AnimatePresence>
          {menuOpen && (
            <div className="fixed inset-0 isolate z-[100] lg:hidden">
              <motion.div
                className="fixed inset-0 z-0 bg-ink/45 backdrop-blur-[2px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setMenuOpen(false)}
              />

              <motion.aside
                className="fixed inset-y-0 right-0 z-10 flex w-[min(85vw,20rem)] flex-col overflow-y-auto bg-surface p-5 shadow-lift"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                role="dialog"
                aria-modal="true"
                aria-label={tx(locale, 'Menu', 'மெனு')}
              >
                <div className="flex items-center justify-between">
                  <Logo />
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label={tx(locale, 'Close menu', 'மெனுவை மூடு')}
                    className="rounded-full p-2 hover:bg-canvas"
                  >
                    <XIcon className="h-5 w-5" />
                  </button>
                </div>
                <nav className="mt-6 flex flex-col gap-1.5">
                  <NavLink to="/" end className={drawerItem}>
                    <span className="flex items-center gap-3">
                      <HomeIcon className="h-4 w-4 shrink-0 text-[#2A8A21]" />
                      <span>{t('home', locale)}</span>
                    </span>
                  </NavLink>

                  <NavLink to="/shop" className={drawerItem}>
                    <span className="flex items-center gap-3">
                      <StoreIcon className="h-4 w-4 shrink-0 text-[#2A8A21]" />
                      <span>{t('allProducts', locale)}</span>
                    </span>
                  </NavLink>

                  <NavLink to="/favorites" className={drawerItem}>
                    <span className="flex items-center gap-3">
                      <HeartIcon className="h-4 w-4 shrink-0 text-rose-500" />
                      <span>{t('savedFavorites', locale)}</span>
                    </span>
                    <span className="rounded-full bg-rose-50 px-2 py-0.5 text-xs font-bold text-rose-600">
                      {favoritesCount}
                    </span>
                  </NavLink>

                  <NavLink to="/cart" className={drawerItem}>
                    <span className="flex items-center gap-3">
                      <ShoppingCartIcon className="h-4 w-4 shrink-0 text-[#2A8A21]" />
                      <span>{t('yourCart', locale)}</span>
                    </span>
                    <span className="rounded-full bg-[#E9F7E8] px-2 py-0.5 text-xs font-bold text-[#15571E]">
                      {cartCount}
                    </span>
                  </NavLink>

                  <div className="my-2 h-px bg-line" />

                  <NavLink to="/about" className={drawerItem}>
                    <span className="flex items-center gap-3">
                      <InfoIcon className="h-4 w-4 shrink-0 text-[#2A8A21]" />
                      <span>{t('about', locale)}</span>
                    </span>
                  </NavLink>

                  <NavLink to="/contact" className={drawerItem}>
                    <span className="flex items-center gap-3">
                      <PhoneIcon className="h-4 w-4 shrink-0 text-[#2A8A21]" />
                      <span>{t('contact', locale)}</span>
                    </span>
                  </NavLink>
                </nav>
                <div className="mt-auto flex flex-col gap-1 border-t border-line pt-4 text-sm">
                  {user ? (
                    <Link
                      to={user.role === 'admin' ? '/admin' : '/account'}
                      className="flex items-center gap-2.5 rounded-xl bg-[#E9F7E8]/70 px-3.5 py-2.5 font-semibold text-[#15571E] hover:bg-[#E9F7E8]"
                    >
                      {user.role === 'admin' ? (
                        <ShieldCheckIcon className="h-4 w-4 shrink-0" />
                      ) : (
                        <PackageIcon className="h-4 w-4 shrink-0" />
                      )}
                      <span>{user.role === 'admin' ? t('adminDashboard', locale) : tx(locale, 'My account & orders', 'என் கணக்கு & ஆர்டர்கள்')}</span>
                    </Link>
                  ) : (
                    <Link
                      to="/login"
                      className="flex items-center gap-2.5 rounded-xl bg-[#2A8A21] px-3.5 py-2.5 font-semibold text-white hover:bg-[#15571E]"
                    >
                      <UserIcon className="h-4 w-4 shrink-0" />
                      <span>{t('customerSignIn', locale)}</span>
                    </Link>
                  )}
                </div>
              </motion.aside>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </header>
  );
}
