import { Link } from 'react-router-dom';
import { ChevronRightIcon, TruckIcon } from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { STORE_INFO } from '../data/catalog';
import { useSeo } from '../utils/seo';
import { localizeStoreLocation, localizeStoreName, t, tx, type StoreLocale } from '../utils/localization';

function getPolicySections(locale: StoreLocale) {
  if (locale === 'ta') {
    return [
      {
        number: '01',
        title: 'உள்ளூர் வழங்கல் & அனுப்புதல்',
        body: 'ஆர்டர்கள் எங்கள் வாங்கல் செக்போஸ்ட் கடையில் பேக் செய்யப்பட்டு வாங்கல் மற்றும் கரூர் சுற்றுப்புறங்களில் உள்ளூரில் வழங்கப்படுகின்றன.'
      },
      {
        number: '02',
        title: 'ஆர்டர் நிலை புதுப்பிப்புகள்',
        body: 'உங்கள் வாடிக்கையாளர் கணக்கு ஆர்டர் வரலாற்றில் இருந்து எப்போது வேண்டுமானாலும் உங்கள் ஆர்டர் நிலையைப் (நிலுவையில், உறுதி செய்யப்பட்டது, பேக் செய்யப்பட்டது, அனுப்பப்பட்டது, வழங்கப்பட்டது) பார்க்கலாம்.'
      },
      {
        number: '03',
        title: 'திருப்பி அனுப்புதல் & மாற்றங்கள்',
        body: 'ஒரு பொருள் சேதமடைந்தாலோ, சிந்தியிருந்தாலோ அல்லது தவறாக வந்தாலோ, உடனடி மாற்றம் அல்லது தீர்வுக்காக 24 மணி நேரத்திற்குள் உங்கள் ஆர்டர் எண்ணுடன் வாட்ஸ்அப்பில் தொடர்பு கொள்ளவும் அல்லது கடைக்கு வரவும்.'
      }
    ];
  }

  return [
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
}

export function ShippingReturns() {
  const { locale } = useStore();
  const storeName = localizeStoreName(locale);
  const storeLoc = localizeStoreLocation(locale);
  const policySections = getPolicySections(locale);

  useSeo(
    t('shippingReturns', locale),
    tx(
      locale,
      'Delivery and return guidelines for Kavery Stores orders in and around Vangal, Karur.',
      'வாங்கல், கரூர் சுற்றுப்புறங்களில் காவேரி ஸ்டோர்ஸ் ஆர்டர்களுக்கான டெலிவரி மற்றும் திருப்பி அனுப்புதல் விதிமுறைகள்.'
    )
  );

  return (
    <div className="bg-canvas pb-14">
      <section className="border-b border-line bg-gradient-to-br from-[#EDF7E8] via-[#F7FAF5] to-[#E5F3DF]">
        <div className="container-page max-w-4xl py-10 sm:py-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted">
            <Link to="/" className="hover:text-brand">{t('home', locale)}</Link>
            <ChevronRightIcon className="h-3.5 w-3.5" />
            <span className="font-semibold text-ink">{t('shippingReturns', locale)}</span>
          </nav>

          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-strong">
            <TruckIcon className="h-3.5 w-3.5" /> {tx(locale, 'Delivery & Return Guidelines', 'டெலிவரி & திருப்பி அனுப்புதல் விதிகள்')}
          </span>
          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {t('shippingReturns', locale)}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            {tx(
              locale,
              `Delivery and return terms for orders fulfilled by ${STORE_INFO.name}, Vangal, Karur.`,
              `${storeLoc} ${storeName} மூலம் வழங்கப்படும் ஆர்டர்களுக்கான டெலிவரி மற்றும் திருப்பி அனுப்புதல் விதிமுறைகள்.`
            )}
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
