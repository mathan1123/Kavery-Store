import { Link } from 'react-router-dom';
import { ChevronRightIcon, FileTextIcon, MailIcon, MapPinIcon } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';
import { useSeo } from '../utils/seo';

const termsSections = [
  {
    number: '01',
    title: 'Storefront Scope & Eligibility',
    body: [
      `This online storefront is operated by ${STORE_INFO.name}, located at ${STORE_INFO.address}. By browsing or placing an order on this website, you agree to these Terms & Conditions.`,
      'Orders are intended for customers in and around Vangal and Karur. Customers must provide an accurate name, phone/WhatsApp number, and delivery address when checking out.'
    ]
  },
  {
    number: '02',
    title: 'Product Catalogue, Pack Sizes & Pricing',
    body: [
      '• Selling prices are shown in Indian Rupees (₹) per selected pack size or unit variation (such as 50 g, 100 g, 250 g, 500 g, 1 kg, 2 kg, 5 kg, or applicable hardware/household units).',
      '• Items marked ₹0.00 or with zero available stock in the store inventory are not automatically published as available for sale.',
      '• Product images are representative; natural agricultural grains, pulses, spices, and oil cakes may have slight seasonal colour or grain-size variation.'
    ]
  },
  {
    number: '03',
    title: 'Order Confirmation & Fulfilment',
    body: [
      '• When you complete checkout, your order is assigned a unique Order ID (e.g., KS-...) and recorded as Pending.',
      '• All orders are subject to physical stock verification at Kavery Stores. Store staff update order progress through Confirmed, Packed, Dispatched, and Delivered.',
      '• If an item runs out of stock before packing, our staff will contact you via phone or WhatsApp before proceeding.'
    ]
  },
  {
    number: '04',
    title: 'Payments (Cash on Delivery & Online Payment)',
    body: [
      '• Cash on Delivery (COD): Pay the total order amount directly upon delivery.',
      '• Online Payment: Pay through our integrated online payment gateway at checkout (subject to merchant gateway availability). Confirmed online orders record your payment reference alongside your Order ID.'
    ]
  },
  {
    number: '05',
    title: 'Cancellations, Returns & Enquiries',
    body: [
      '• To request a cancellation before dispatch, or to report a damaged, spilled, or incorrect item after delivery, contact Kavery Stores via WhatsApp or visit our Vangal Checkpost store with your Order ID.',
      '• Further delivery and replacement guidelines are available on our Shipping & Returns page.'
    ]
  }
];

export function Terms() {
  useSeo(
    'Terms & Conditions',
    `Terms and conditions for shopping online with ${STORE_INFO.name}, Vangal, Karur.`
  );

  return (
    <div className="bg-canvas pb-14">
      {/* Header Banner */}
      <section className="border-b border-line bg-gradient-to-br from-[#EDF7E8] via-[#F7FAF5] to-[#E5F3DF]">
        <div className="container-page max-w-4xl py-10 sm:py-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted">
            <Link to="/" className="hover:text-brand">Home</Link>
            <ChevronRightIcon className="h-3.5 w-3.5" />
            <span className="font-semibold text-ink">Terms &amp; Conditions</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-strong">
              <FileTextIcon className="h-3.5 w-3.5" /> Store Terms
            </span>
            <span className="text-xs text-muted">Effective: November 2026</span>
          </div>

          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Terms governing catalogue pricing, pack sizes, payments, and order fulfilment at {STORE_INFO.name}, Vangal, Karur.
          </p>
        </div>
      </section>

      {/* Terms Sections */}
      <div className="container-page max-w-4xl pt-8 space-y-5">
        {termsSections.map((sec) => (
          <section key={sec.number} className="rounded-xl border border-line bg-surface p-6 shadow-soft sm:p-7">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-soft font-display text-xs font-extrabold text-brand-strong">
                {sec.number}
              </span>
              <h2 className="font-display text-lg font-bold text-ink">{sec.title}</h2>
            </div>
            <div className="mt-3 space-y-2 text-sm leading-relaxed text-muted sm:pl-10">
              {sec.body.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </section>
        ))}

        {/* Store Contact Footer Card */}
        <section className="rounded-xl border border-line bg-surface p-6 shadow-soft sm:p-7">
          <h2 className="font-display text-base font-bold text-ink">Store Contact Details</h2>
          <div className="mt-3 grid gap-3 text-sm text-muted sm:grid-cols-2">
            <p className="flex items-start gap-2">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{STORE_INFO.name}, {STORE_INFO.address}</span>
            </p>
            <p className="flex items-center gap-2">
              <MailIcon className="h-4 w-4 shrink-0 text-brand" />
              <span>{STORE_INFO.email}</span>
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3 border-t border-line pt-4 text-xs font-semibold">
            <Link to="/privacy" className="text-brand hover:underline">Privacy Policy →</Link>
            <Link to="/shipping-returns" className="text-brand hover:underline">Shipping &amp; Returns →</Link>
            <Link to="/contact" className="text-brand hover:underline">Contact Us →</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
