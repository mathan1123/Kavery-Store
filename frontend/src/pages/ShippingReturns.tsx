import { Link } from 'react-router-dom';
import { ChevronRightIcon, TruckIcon } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';
import { useSeo } from '../utils/seo';

const policySections = [
  {
    number: '01',
    title: 'Local Fulfilment & Dispatch',
    body: 'Orders are packed at our Vangal Checkpost store and dispatched locally in and around Vangal and Karur.'
  },
  {
    number: '02',
    title: 'Order Status Updates',
    body: 'Track your order progress (Pending, Confirmed, Packed, Dispatched, Delivered) anytime from your customer account order history.'
  },
  {
    number: '03',
    title: 'Returns & Exchanges',
    body: 'If an item arrives damaged, spilled or incorrect, please contact us via WhatsApp or visit the store within 24 hours with your Order ID for a prompt replacement or resolution.'
  }
];

export function ShippingReturns() {
  useSeo('Shipping & Returns', 'Delivery and return guidelines for Kavery Stores orders in and around Vangal, Karur.');

  return (
    <div className="bg-canvas pb-14">
      <section className="border-b border-line bg-gradient-to-br from-[#EDF7E8] via-[#F7FAF5] to-[#E5F3DF]">
        <div className="container-page max-w-4xl py-10 sm:py-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted">
            <Link to="/" className="hover:text-brand">Home</Link>
            <ChevronRightIcon className="h-3.5 w-3.5" />
            <span className="font-semibold text-ink">Shipping &amp; Returns</span>
          </nav>

          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-strong">
            <TruckIcon className="h-3.5 w-3.5" /> Delivery &amp; Return Guidelines
          </span>
          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Shipping &amp; Returns
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Delivery and return terms for orders fulfilled by {STORE_INFO.name}, Vangal, Karur.
          </p>
        </div>
      </section>

      <div className="container-page max-w-4xl space-y-5 pt-8">
        {policySections.map((sec) => (
          <section key={sec.number} className="rounded-xl border border-line bg-surface p-6 shadow-soft sm:p-7">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-soft font-display text-xs font-extrabold text-brand-strong">
                {sec.number}
              </span>
              <h2 className="font-display text-lg font-bold text-ink">{sec.title}</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:pl-10">{sec.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
