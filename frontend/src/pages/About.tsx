import { Link } from 'react-router-dom';
import {
  ArrowRightIcon,
  CheckCircle2Icon,
  ChevronRightIcon,
  ClockIcon,
  ExternalLinkIcon,
  LayersIcon,
  MapPinIcon,
  MessageCircleIcon,
  PackageCheckIcon,
  ShieldCheckIcon,
  TruckIcon
} from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { STORE_INFO } from '../data/catalog';
import { useSeo } from '../utils/seo';

export function About() {
  useSeo(
    'About Kavery Stores',
    `About ${STORE_INFO.name} at ${STORE_INFO.address} — online grocery, agricultural grains, millets, pulses, spices, feed, household and selected hardware store.`
  );

  const { categories } = useStore();
  const activeCategories = categories.filter((c) => c.active !== false);
  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${STORE_INFO.name}, I would like to know more about your store.`
  )}`;

  return (
    <div className="bg-canvas pb-14">
      <section className="border-b border-line bg-[#E9F7E8]">
        <div className="container-page max-w-6xl py-10 sm:py-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted">
            <Link to="/" className="hover:text-brand">Home</Link>
            <ChevronRightIcon className="h-3.5 w-3.5" />
            <span className="font-semibold text-ink">About Us</span>
          </nav>

          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#15571E] shadow-sm">
            <MapPinIcon className="h-3.5 w-3.5 text-[#2A8A21]" /> {STORE_INFO.name} · {STORE_INFO.shortLocation}
          </span>
          <h1 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#0F3F16] sm:text-4xl">
            About {STORE_INFO.name}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            Located at {STORE_INFO.address}, Kavery Stores provides an online storefront for customers in and around Karur to browse groceries, agricultural grains, millets, pulses, spices, animal feed, household &amp; pooja items, and selected hardware anytime.
          </p>
        </div>
      </section>

      <div className="container-page max-w-6xl space-y-10 pt-8">
        {/* Store Objectives & Overview */}
        <section className="grid items-center gap-8 rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-8 lg:grid-cols-2">
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2A8A21]">Store Overview</p>
            <h2 className="font-serif text-2xl font-bold text-[#0F3F16] sm:text-3xl">
              Wide Catalogue &amp; Simple Online Ordering
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Our online store makes it simple to search across 8 store categories by keyword and pack size, review selling prices and stock availability, and submit complete orders with your delivery address and payment choice in one place.
            </p>
            <ul className="space-y-2.5 pt-1 text-sm text-ink">
              <li className="flex items-start gap-2.5">
                <CheckCircle2Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#2A8A21]" />
                <span>Pack and weight variations (50 g, 100 g, 250 g, 500 g, 1 kg, 2 kg, 5 kg &amp; unit packs)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#2A8A21]" />
                <span>Cash on Delivery and Online Payment gateway support</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#2A8A21]" />
                <span>Instant Order ID confirmation and live order status updates</span>
              </li>
            </ul>
          </div>

          <div className="overflow-hidden rounded-xl border border-line bg-[#E9F7E8]">
            <img
              src="/images/kavery-hero.jpg"
              alt="Kavery Stores grains, rice, spices and groceries"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </section>

        {/* Core Store Capabilities from Document */}
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="flex items-start gap-3.5 rounded-xl border border-line bg-surface p-5 shadow-soft">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F7E8] text-[#2A8A21]">
              <LayersIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-sm font-bold text-ink">Pack Size Selection</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Weight and unit variants assigned per product with individual pricing and stock status.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-xl border border-line bg-surface p-5 shadow-soft">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F7E8] text-[#2A8A21]">
              <PackageCheckIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-sm font-bold text-ink">Verified Availability</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Items priced at ₹0.00 or with zero quantity are not published as available for sale.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-xl border border-line bg-surface p-5 shadow-soft">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F7E8] text-[#2A8A21]">
              <ShieldCheckIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-sm font-bold text-ink">Secure Checkout</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Customer account order history, delivery address form, Cash on Delivery, and Online Payment.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#2A8A21]">Customer Support</p>
              <h2 className="mt-1 font-display text-xl font-extrabold text-ink sm:text-2xl">
                Store Hours, Delivery &amp; Help
              </h2>
            </div>
            <Link to="/contact" className="text-xs font-bold text-[#2A8A21] hover:underline">
              Contact the store →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-line bg-surface p-5 shadow-soft">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-ink">
                <ClockIcon className="h-4 w-4 text-[#2A8A21]" /> Store Hours
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Opening hours are not listed yet. Please check with us on WhatsApp before visiting.
              </p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-5 shadow-soft">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-ink">
                <TruckIcon className="h-4 w-4 text-[#2A8A21]" /> Local Delivery
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                We fulfil orders in and around Vangal and Karur. Contact us to confirm delivery availability for your area.
              </p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-5 shadow-soft">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-ink">
                <MessageCircleIcon className="h-4 w-4 text-[#2A8A21]" /> Product &amp; Order Help
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Ask us about product availability, pack sizes or an existing order. Include the product name or Order ID for quicker help.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-surface p-5 shadow-soft sm:p-6">
            <h3 className="font-display text-lg font-bold text-ink">Quick Answers</h3>
            <div className="mt-2 grid gap-x-6 divide-y divide-line md:grid-cols-2 md:divide-y-0">
              <details className="border-b border-line py-3 md:border-b-0">
                <summary className="cursor-pointer text-sm font-semibold text-ink">How do I track an order?</summary>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Sign in and check your account order history for the latest order status.
                </p>
              </details>
              <details className="border-b border-line py-3 md:border-b-0">
                <summary className="cursor-pointer text-sm font-semibold text-ink">What if an item is damaged or incorrect?</summary>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Contact us within 24 hours via WhatsApp or visit the store with your Order ID.
                </p>
              </details>
            </div>
            <Link to="/shipping-returns" className="mt-2 inline-flex text-xs font-bold text-[#2A8A21] hover:underline">
              See shipping &amp; returns details →
            </Link>
          </div>
        </section>

        {/* 8 Store Categories */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-extrabold text-ink sm:text-2xl">
                Product Catalogue &amp; Categories
              </h2>
              <p className="mt-1 text-sm text-muted">
                8 store departments available across our online catalogue.
              </p>
            </div>
            <Link to="/shop" className="text-xs font-bold text-[#2A8A21] hover:underline">
              Browse Full Catalogue →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {activeCategories.map((c) => (
              <Link
                key={c.id}
                to={`/shop?category=${c.slug}`}
                className="group flex flex-col rounded-xl border border-line bg-surface p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:border-[#2A8A21]/50"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={c.image}
                    alt={c.name}
                    className="h-12 w-12 shrink-0 rounded-lg border border-line bg-[#F6F8F5] object-contain p-1"
                  />
                  <h3 className="font-display text-sm font-bold text-ink group-hover:text-[#2A8A21]">{c.name}</h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted">{c.description}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Store Address & Map */}
        <section className="grid items-stretch gap-6 rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-8 lg:grid-cols-[1fr_1.15fr]">
          <div className="flex flex-col justify-between space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#2A8A21]">Store Location</p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-ink">{STORE_INFO.name}</h2>
              <p className="mt-3 flex items-start gap-2.5 text-sm text-muted">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#2A8A21]" />
                <span>{STORE_INFO.address}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#2A8A21] px-5 text-xs font-bold text-white hover:bg-[#15571E]"
              >
                Browse Products <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href={STORE_INFO.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 text-xs font-bold text-ink hover:border-[#2A8A21] hover:text-[#2A8A21]"
              >
                <ExternalLinkIcon className="h-4 w-4" /> Open in Maps
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-emerald-200 bg-[#E9F7E8] px-4 text-xs font-bold text-[#15571E] hover:bg-emerald-100"
              >
                <MessageCircleIcon className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-line bg-canvas">
            <iframe
              title="Kavery Stores Location Map — Vangal, Karur"
              src={STORE_INFO.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full border-0 lg:h-full lg:min-h-[240px]"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
