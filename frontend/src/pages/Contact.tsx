import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRightIcon,
  ClockIcon,
  ExternalLinkIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  NavigationIcon,
  SendIcon,
  TruckIcon
} from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../contexts/StoreContext';
import { STORE_INFO } from '../data/catalog';
import { FormField } from '../components/FormField';
import { useSeo } from '../utils/seo';
import { localizeStoreAddress, localizeStoreName, t, tx } from '../utils/localization';

export function Contact() {
  const { locale } = useStore();
  const storeName = localizeStoreName(locale);
  const storeAddress = localizeStoreAddress(locale);

  useSeo(
    tx(locale, 'Contact Kavery Stores', 'காவேரி ஸ்டோர்ஸைத் தொடர்பு கொள்ள'),
    tx(
      locale,
      `Contact Kavery Stores at ${STORE_INFO.address}, view our map location, or reach us on WhatsApp.`,
      `${storeAddress} முகவரியில் உள்ள காவேரி ஸ்டோர்ஸைத் தொடர்பு கொள்ளுங்கள், வரைபடத்தைப் பாருங்கள் அல்லது வாட்ஸ்அப்பில் இணையுங்கள்.`
    )
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [orderId, setOrderId] = useState('');
  const [message, setMessage] = useState('');

  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${STORE_INFO.name}, I have an enquiry.`
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(
      tx(
        locale,
        'Thank you! Your enquiry has been noted. For quickest response, message us on WhatsApp.',
        'நன்றி! உங்கள் விசாரணை பதிவு செய்யப்பட்டது. விரைவான பதிலுக்கு வாட்ஸ்அப்பில் செய்தி அனுப்புங்கள்.'
      )
    );
    setName('');
    setPhone('');
    setEmail('');
    setOrderId('');
    setMessage('');
  };

  const handleWhatsAppEnquiry = () => {
    const text = `Hello ${STORE_INFO.name},\nName: ${name || '-'}\nPhone: ${phone || '-'}\nEmail: ${email || '-'}\nOrder ID: ${orderId || '-'}\nMessage: ${message || 'I would like to enquire about an order.'}`;
    window.open(`https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-canvas pb-14">
      <section className="border-b border-line bg-[#E9F7E8]">
        <div className="container-page max-w-6xl py-10 sm:py-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted">
            <Link to="/" className="hover:text-brand">{t('home', locale)}</Link>
            <ChevronRightIcon className="h-3.5 w-3.5" />
            <span className="font-semibold text-ink">{t('contact', locale)}</span>
          </nav>

          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#15571E] shadow-sm">
            <MessageCircleIcon className="h-3.5 w-3.5 text-[#2A8A21]" /> {tx(locale, 'Contact & Trust', 'தொடர்பு & நம்பிக்கை')}
          </span>
          <h1 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#0F3F16] sm:text-4xl">
            {tx(locale, `Contact ${STORE_INFO.name}`, `${storeName} தொடர்பு`)}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {tx(
              locale,
              `Reach our store at ${STORE_INFO.address} using the WhatsApp shortcut, enquiry form, or map location below.`,
              `${storeAddress} முகவரியில் உள்ள எங்கள் கடையை வாட்ஸ்அப், விசாரணை படிவம் அல்லது கீழே உள்ள வரைபடம் மூலம் தொடர்பு கொள்ளலாம்.`
            )}
          </p>
        </div>
      </section>

      <div className="container-page max-w-6xl space-y-8 pt-8">
        {/* 3 Authentic Contact Cards */}
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-line bg-surface p-5 shadow-soft">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#E9F7E8] text-[#2A8A21]">
              <MapPinIcon className="h-4 w-4" />
            </span>
            <h2 className="mt-3 font-display text-sm font-bold text-ink">{tx(locale, 'Store Address', 'கடை முகவரி')}</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">{storeAddress}</p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-emerald-200 bg-[#E9F7E8] p-5 shadow-soft transition-colors hover:bg-emerald-100/80"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#2A8A21] text-white">
              <MessageCircleIcon className="h-4 w-4" />
            </span>
            <h2 className="mt-3 font-display text-sm font-bold text-ink">{tx(locale, 'WhatsApp Contact Shortcut', 'வாட்ஸ்அப் விரைவுத் தொடர்பு')}</h2>
            <p className="mt-1 text-xs font-semibold text-[#15571E]">{STORE_INFO.whatsappDisplay}</p>
            <p className="mt-0.5 text-[11px] text-[#2A8A21]">{tx(locale, 'Tap to chat on WhatsApp →', 'வாட்ஸ்அப்பில் பேச தட்டவும் →')}</p>
          </a>

          <div className="rounded-xl border border-line bg-surface p-5 shadow-soft">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#E9F7E8] text-[#2A8A21]">
              <MailIcon className="h-4 w-4" />
            </span>
            <h2 className="mt-3 font-display text-sm font-bold text-ink">{tx(locale, 'Store Email', 'கடை மின்னஞ்சல்')}</h2>
            <p className="mt-1 text-xs font-medium text-ink">{STORE_INFO.email}</p>
            <p className="mt-0.5 text-[11px] text-muted">{tx(locale, 'Order & catalogue enquiries', 'ஆர்டர் & பட்டியல் விசாரணைகள்')}</p>
          </div>
        </section>

        <section className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <div className="rounded-2xl border border-line bg-surface p-5 shadow-soft">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <ClockIcon className="h-4 w-4 text-[#2A8A21]" /> {tx(locale, 'Store Hours', 'கடை திறந்திருக்கும் நேரம்')}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {tx(
                  locale,
                  'Current opening hours are not listed yet. Please message us on WhatsApp to confirm before visiting.',
                  'தற்போதைய திறக்கும் நேரங்கள் இன்னும் பட்டியலிடப்படவில்லை. வருவதற்கு முன் வாட்ஸ்அப்பில் உறுதிப்படுத்தவும்.'
                )}
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#2A8A21] hover:text-[#15571E]"
              >
                {tx(locale, 'Check hours on WhatsApp', 'வாட்ஸ்அப்பில் நேரத்தை சரிபார்க்க')} <ExternalLinkIcon className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-5 shadow-soft">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <TruckIcon className="h-4 w-4 text-[#2A8A21]" /> {tx(locale, 'Local Delivery', 'உள்ளூர் டெலிவரி')}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {tx(
                  locale,
                  'Orders are fulfilled locally in and around Vangal and Karur. Message us with your area to confirm delivery availability.',
                  'வாங்கல் மற்றும் கரூர் சுற்றுப்புறங்களில் ஆர்டர்கள் வழங்கப்படுகின்றன. உங்கள் பகுதிக்கு டெலிவரி உள்ளதா என செய்தி அனுப்பவும்.'
                )}
              </p>
              <Link to="/shipping-returns" className="mt-3 inline-flex text-xs font-bold text-[#2A8A21] hover:text-[#15571E]">
                {tx(locale, 'Read delivery & return guidelines →', 'டெலிவரி & திருப்பி அனுப்புதல் விதிகளைப் படிக்க →')}
              </Link>
            </div>

            <div className="rounded-2xl border border-[#D8EBD3] bg-[#E9F7E8] p-5">
              <h2 className="font-display text-sm font-bold text-[#15571E]">
                {tx(locale, 'What to include in your enquiry', 'உங்கள் விசாரணையில் எதைக் குறிப்பிட வேண்டும்')}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                {tx(
                  locale,
                  'Share the product name, pack size and quantity. For an existing order or a delivery issue, include your Order ID so we can help faster.',
                  'பொருளின் பெயர், பேக் அளவு மற்றும் எண்ணிக்கையைப் பகிரவும். ஏற்கனவே உள்ள ஆர்டர் அல்லது டெலிவரி பிரச்சனைக்கு உங்கள் ஆர்டர் எண்ணையும் சேர்க்கவும்.'
                )}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5 shadow-soft sm:p-6">
            <h2 className="font-display text-lg font-bold text-ink">{tx(locale, 'Frequently Asked Questions', 'அடிக்கடி கேட்கப்படும் கேள்விகள்')}</h2>
            <div className="mt-3 divide-y divide-line">
              <details className="py-3">
                <summary className="cursor-pointer text-sm font-semibold text-ink">
                  {tx(locale, 'Which areas do you deliver to?', 'எந்தப் பகுதிகளுக்கு டெலிவரி செய்கிறீர்கள்?')}
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {tx(
                    locale,
                    'We fulfil orders locally in and around Vangal and Karur. Contact us with your area to check availability.',
                    'வாங்கல் மற்றும் கரூர் சுற்றுப்புறங்களில் ஆர்டர்களை வழங்குகிறோம். உங்கள் பகுதியைச் சரிபார்க்க தொடர்பு கொள்ளுங்கள்.'
                  )}
                </p>
              </details>
              <details className="py-3">
                <summary className="cursor-pointer text-sm font-semibold text-ink">
                  {tx(locale, 'How can I check my order status?', 'என் ஆர்டர் நிலையை எப்படிப் பார்ப்பது?')}
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {tx(
                    locale,
                    'Sign in and open your account order history to see updates such as confirmed, packed, dispatched or delivered.',
                    'உள்நுழைந்து உங்கள் கணக்கு ஆர்டர் வரலாற்றில் உறுதி செய்யப்பட்டது, பேக் செய்யப்பட்டது, அனுப்பப்பட்டது அல்லது வழங்கப்பட்டது போன்ற நிலைகளைப் பார்க்கலாம்.'
                  )}
                </p>
              </details>
              <details className="py-3">
                <summary className="cursor-pointer text-sm font-semibold text-ink">
                  {tx(locale, 'What if an item is damaged or incorrect?', 'பொருள் சேதமடைந்தாலோ தவறாக இருந்தாலோ என்ன செய்வது?')}
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {tx(
                    locale,
                    'Contact us within 24 hours via WhatsApp or visit the store with your Order ID so we can help resolve it.',
                    'தீர்வு காண 24 மணி நேரத்திற்குள் உங்கள் ஆர்டர் எண்ணுடன் வாட்ஸ்அப்பில் தொடர்பு கொள்ளவும் அல்லது கடைக்கு வரவும்.'
                  )}
                </p>
              </details>
              <details className="py-3">
                <summary className="cursor-pointer text-sm font-semibold text-ink">
                  {tx(locale, 'Can I ask about pack sizes or product availability?', 'பேக் அளவுகள் அல்லது பொருள் இருப்பு பற்றி கேட்கலாமா?')}
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {tx(
                    locale,
                    'Yes. Send us the product name and the pack size you need using the enquiry form or WhatsApp.',
                    'ஆம். விசாரணை படிவம் அல்லது வாட்ஸ்அப் மூலம் பொருளின் பெயர் மற்றும் தேவையான பேக் அளவை அனுப்பவும்.'
                  )}
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* Contact Form + Interactive Map Location */}
        <section className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-line bg-surface p-6 shadow-soft">
            <div className="border-b border-line pb-3">
              <h2 className="font-display text-lg font-bold text-ink">{tx(locale, 'Send an Enquiry', 'விசாரணை அனுப்பவும்')}</h2>
              <p className="mt-0.5 text-xs text-muted">
                {tx(
                  locale,
                  'Send your question here or forward it directly via WhatsApp.',
                  'உங்கள் கேள்வியை இங்கே அனுப்பவும் அல்லது நேரடியாக வாட்ஸ்அப்பில் அனுப்பவும்.'
                )}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label={tx(locale, 'Your name', 'உங்கள் பெயர்')} id="cnt-name" required>
                <input
                  id="cnt-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input"
                  placeholder={tx(locale, 'Enter your name', 'உங்கள் பெயரை உள்ளிடவும்')}
                />
              </FormField>
              <FormField label={tx(locale, 'Phone / WhatsApp number', 'தொலைபேசி / வாட்ஸ்அப் எண்')} id="cnt-phone" required>
                <input
                  id="cnt-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="input"
                  placeholder={tx(locale, 'e.g. 9876543210', 'எ.கா. 9876543210')}
                />
              </FormField>
              <FormField label={tx(locale, 'Email address (optional)', 'மின்னஞ்சல் முகவரி (விருப்பம்)')} id="cnt-email">
                <input
                  id="cnt-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input"
                  placeholder="you@example.com"
                />
              </FormField>
              <FormField label={tx(locale, 'Order ID (optional)', 'ஆர்டர் எண் (விருப்பம்)')} id="cnt-order-id">
                <input
                  id="cnt-order-id"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  className="input"
                  placeholder={tx(locale, 'For an existing order', 'ஏற்கனவே உள்ள ஆர்டருக்கு')}
                />
              </FormField>
            </div>

            <FormField label={tx(locale, 'Message', 'செய்தி')} id="cnt-msg" required>
              <textarea
                id="cnt-msg"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="input"
                placeholder={tx(
                  locale,
                  'Write your product enquiry, pack size question or Order ID...',
                  'உங்கள் பொருள் விசாரணை, பேக் அளவு கேள்வி அல்லது ஆர்டர் எண்ணை எழுதவும்...'
                )}
              />
            </FormField>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
              <button
                type="submit"
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#2A8A21] px-5 text-xs font-bold text-white hover:bg-[#15571E]"
              >
                <SendIcon className="h-4 w-4" /> {tx(locale, 'Send Enquiry', 'விசாரணை அனுப்பு')}
              </button>
              <button
                type="button"
                onClick={handleWhatsAppEnquiry}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-emerald-200 bg-[#E9F7E8] px-4 text-xs font-bold text-[#15571E] hover:bg-emerald-100"
              >
                <MessageCircleIcon className="h-4 w-4" /> {tx(locale, 'Send via WhatsApp', 'வாட்ஸ்அப்பில் அனுப்பு')}
              </button>
            </div>
          </form>

        </section>

        {/* Store Map Location Card */}
        <section className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line p-5">
              <div>
                <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                  <NavigationIcon className="h-4 w-4 text-[#2A8A21]" /> {tx(locale, 'Store Map Location', 'கடை வரைபட இருப்பிடம்')}
                </h2>
                <p className="mt-0.5 text-xs text-muted">{storeAddress}</p>
              </div>
              <a
                href={STORE_INFO.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-3.5 py-2 text-xs font-semibold text-ink hover:border-[#2A8A21] hover:text-[#2A8A21]"
              >
                <ExternalLinkIcon className="h-3.5 w-3.5" /> {tx(locale, 'Get Directions', 'வழி காட்டு')}
              </a>
            </div>

            <div className="relative bg-canvas">
              <iframe
                title={tx(locale, 'Kavery Stores Map — Vangal Checkpost, Karur', 'காவேரி ஸ்டோர்ஸ் வரைபடம் — வாங்கல் செக்போஸ்ட், கரூர்')}
                src={STORE_INFO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[360px] w-full border-0 sm:h-[440px] lg:h-[520px]"
              />
            </div>

            <div className="border-t border-line bg-[#E9F7E8]/60 px-5 py-3 text-xs text-muted">
              <span className="font-semibold text-ink">{tx(locale, 'Address', 'முகவரி')}:</span> {storeAddress}
            </div>
        </section>
      </div>
    </div>
  );
}
