import { Link } from 'react-router-dom';
import { ChevronRightIcon, LockIcon, MailIcon, MapPinIcon, ShieldCheckIcon } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';
import { useSeo } from '../utils/seo';

const sections = [
  {
    number: '01',
    title: 'Information We Collect',
    body: [
      'When you create a customer account or place an order with Kavery Stores, we collect only the details required to fulfil your order and support your account:',
      '• Account details: Full name, email address, phone/WhatsApp number, and an encrypted password.',
      '• Delivery details: Street/village address, town/city, pincode, and optional order packing notes.',
      '• Order records: Selected items, pack sizes, quantities, order ID, payment choice, and fulfilment status.'
    ]
  },
  {
    number: '02',
    title: 'How We Use Your Information',
    body: [
      'Your details are used strictly for store operations:',
      '• Confirming, packing, and delivering your grocery, grain, feed, household, and hardware orders.',
      '• Displaying your past orders and saved delivery address inside your customer account.',
      '• Contacting you by phone or WhatsApp regarding stock availability, pack adjustments, or delivery coordination.'
    ]
  },
  {
    number: '03',
    title: 'Payment & Account Security',
    body: [
      '• Encrypted transport: Production store traffic runs over HTTPS (SSL) so customer details and checkout requests are encrypted in transit.',
      '• Password protection: Customer and store staff passwords are stored using secure hashing and protected by role-limited access.',
      '• Online payments: Online payment gateway transactions are handled directly by the integrated payment provider. Kavery Stores never stores your card number, CVV, or UPI PIN.'
    ]
  },
  {
    number: '04',
    title: 'Data Retention & Sharing',
    body: [
      'Kavery Stores does not sell or rent customer contact details to third-party marketers. Order and account records are retained only so store staff can manage fulfilment and so you can review your purchase history.'
    ]
  },
  {
    number: '05',
    title: 'Updating Your Details & Contact',
    body: [
      'You can update your name, phone number, and default delivery address anytime from your Customer Account page. For any privacy questions or correction requests, please contact Kavery Stores directly.'
    ]
  }
];

export function Privacy() {
  useSeo(
    'Privacy Policy',
    `Privacy policy explaining how ${STORE_INFO.name}, Vangal, Karur collects, protects, and uses customer account and order details.`
  );

  return (
    <div className="bg-canvas pb-14">
      {/* Header Banner */}
      <section className="border-b border-line bg-gradient-to-br from-[#EDF7E8] via-[#F7FAF5] to-[#E5F3DF]">
        <div className="container-page max-w-4xl py-10 sm:py-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted">
            <Link to="/" className="hover:text-brand">Home</Link>
            <ChevronRightIcon className="h-3.5 w-3.5" />
            <span className="font-semibold text-ink">Privacy Policy</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-strong">
              <ShieldCheckIcon className="h-3.5 w-3.5" /> Customer Data Protection
            </span>
            <span className="text-xs text-muted">Effective: November 2026</span>
          </div>

          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            {STORE_INFO.name} respects your privacy and keeps your contact, delivery address, and order details secure.
          </p>
        </div>
      </section>

      {/* Policy Sections */}
      <div className="container-page max-w-4xl pt-8 space-y-5">
        {sections.map((sec) => (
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
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink">
            <LockIcon className="h-4 w-4 text-brand" /> Store Privacy Contact
          </h2>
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
            <Link to="/terms" className="text-brand hover:underline">Read Terms &amp; Conditions →</Link>
            <Link to="/shipping-returns" className="text-brand hover:underline">Shipping &amp; Returns →</Link>
            <Link to="/contact" className="text-brand hover:underline">Contact Us →</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
