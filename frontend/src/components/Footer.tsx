import { Link } from 'react-router-dom';
import { MailIcon, MapPinIcon, MessageCircleIcon } from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { STORE_INFO } from '../data/catalog';
import { Logo } from './Logo';

export function Footer() {
  const { categories } = useStore();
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
              Groceries, grains, millets, pulses, spices, animal feed, household cleaning &amp; pooja, and selected hardware in Vangal, Karur.
            </p>
            <div className="space-y-2 text-xs text-emerald-100/80">
              <p className="flex items-start gap-2">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden />
                <span>{STORE_INFO.address}</span>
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
                WhatsApp: {STORE_INFO.whatsappDisplay}
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-emerald-100/80">
              <li><Link to="/" className="transition-colors hover:text-white">Home</Link></li>
              <li><Link to="/shop" className="transition-colors hover:text-white">Shop</Link></li>
              <li><Link to="/about" className="transition-colors hover:text-white">About</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-white">Contact</Link></li>
              <li><Link to="/favorites" className="transition-colors hover:text-white">Favorites</Link></li>
              <li><Link to="/cart" className="transition-colors hover:text-white">Your Cart</Link></li>
            </ul>
          </div>

          {/* Column 3: Catalogue Categories (All 8) */}
          <div className="sm:col-span-2 lg:col-span-4">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-white">
              Categories
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-emerald-100/80 sm:grid-cols-2">
              {activeCategories.map((c) => (
                <li key={c.id} className="leading-snug">
                  <Link
                    to={`/shop?category=${c.slug || c.id}`}
                    className="inline-block transition-colors hover:text-white"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Customer & Staff */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-white">
              Account &amp; Policies
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-emerald-100/80">
              <li><Link to="/account" className="transition-colors hover:text-white">Order History</Link></li>
              <li><Link to="/login" className="transition-colors hover:text-white">Customer Sign In</Link></li>
              <li><Link to="/privacy" className="transition-colors hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/terms" className="transition-colors hover:text-white">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Policy Strip */}
      <div className="bg-[#0B3010] text-emerald-100/75">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-4 pb-20 text-center text-xs sm:flex-row sm:pb-4 sm:text-left">
          <p>© {new Date().getFullYear()} {STORE_INFO.name}, Vangal, Karur. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <span className="text-emerald-100/30">|</span>
            <Link to="/terms" className="hover:text-white">Terms &amp; Conditions</Link>
            <span className="text-emerald-100/30">|</span>
            <Link to="/shipping-returns" className="hover:text-white">Shipping &amp; Returns</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
