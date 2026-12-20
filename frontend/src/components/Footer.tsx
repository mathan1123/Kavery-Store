import { Link } from 'react-router-dom';
import { MailIcon, MapPinIcon, MessageCircleIcon } from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { STORE_INFO } from '../data/catalog';
import { Logo } from './Logo';
import { localizeCategoryName, localizeStoreAddress, localizeStoreLocation, localizeStoreName, t, tx } from '../utils/localization';

export function Footer() {
  const { categories, locale } = useStore();
  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${STORE_INFO.name}, I would like to place or enquire about an order.`
  )}`;

  const activeCategories = categories.filter((c) => c.active !== false);

  return (
    <footer className="mt-auto bg-[#0F3F16] text-white">
      <div className="container-page py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand & Location */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-4">
            <Logo light />
            <p className="max-w-sm text-xs italic leading-relaxed text-emerald-100/85">
              {locale === 'ta'
                ? 'வாங்கல், கரூரில் மளிகைப் பொருட்கள், தானியங்கள், சிறுதானியங்கள், பருப்பு, மசாலா, கால்நடை தீவனம், வீட்டு சுத்தம் & பூஜை மற்றும் தேர்ந்தெடுக்கப்பட்ட கருவிகள்.'
                : 'Groceries, grains, millets, pulses, spices, animal feed, household cleaning & pooja, and selected hardware in Vangal, Karur.'}
            </p>
            <div className="space-y-2 text-xs text-emerald-100/80">
              <p className="flex items-start gap-2">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden />
                <span>{localizeStoreAddress(locale)}</span>
              </p>
              <p className="flex items-center gap-2">
                <MailIcon className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden />
                <span>{STORE_INFO.email}</span>
              </p>
            </div>
            <div className="pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#2A8A21] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#389B2B]"
              >
                <MessageCircleIcon className="h-4 w-4 shrink-0" />
                {tx(locale, 'WhatsApp', 'வாட்ஸ்அப்')}: {STORE_INFO.whatsappDisplay}
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-white">
              {t('quickLinks', locale)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-emerald-100/80">
              <li><Link to="/" className="transition-colors hover:text-white">{t('home', locale)}</Link></li>
              <li><Link to="/shop" className="transition-colors hover:text-white">{t('shop', locale)}</Link></li>
              <li><Link to="/about" className="transition-colors hover:text-white">{t('about', locale)}</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-white">{t('contact', locale)}</Link></li>
              <li><Link to="/favorites" className="transition-colors hover:text-white">{t('favorites', locale)}</Link></li>
              <li><Link to="/cart" className="transition-colors hover:text-white">{t('cart', locale)}</Link></li>
            </ul>
          </div>

          {/* Column 3: Catalogue Categories (All 8) */}
          <div className="sm:col-span-2 lg:col-span-4">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-white">
              {t('categories', locale)}
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-emerald-100/80 sm:grid-cols-2">
              {activeCategories.map((c) => (
                <li key={c.id} className="leading-snug">
                  <Link
                    to={`/shop?category=${c.slug || c.id}`}
                    className="inline-block transition-colors hover:text-white"
                  >
                    {localizeCategoryName(c.slug || c.id || c.name, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Customer & Staff */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-white">
              {t('accountPolicies', locale)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-emerald-100/80">
              <li><Link to="/account" className="transition-colors hover:text-white">{t('orderHistory', locale)}</Link></li>
              <li><Link to="/login" className="transition-colors hover:text-white">{t('signIn', locale)}</Link></li>
              <li><Link to="/privacy" className="transition-colors hover:text-white">{t('privacyPolicy', locale)}</Link></li>
              <li><Link to="/terms" className="transition-colors hover:text-white">{t('terms', locale)}</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Policy Strip */}
      <div className="bg-[#0B3010] text-emerald-100/75">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-4 pb-20 text-center text-xs sm:flex-row sm:pb-4 sm:text-left">
          <p>
            © {new Date().getFullYear()} {localizeStoreName(locale)}, {localizeStoreLocation(locale)}.{' '}
            {tx(locale, 'All rights reserved.', 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/privacy" className="hover:text-white">{t('privacyPolicy', locale)}</Link>
            <span className="text-emerald-100/30">|</span>
            <Link to="/terms" className="hover:text-white">{t('terms', locale)}</Link>
            <span className="text-emerald-100/30">|</span>
            <Link to="/shipping-returns" className="hover:text-white">{t('shippingReturns', locale)}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
