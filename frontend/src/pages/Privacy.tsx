import { Link } from 'react-router-dom';
import { ChevronRightIcon, LockIcon, MailIcon, MapPinIcon, ShieldCheckIcon } from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { STORE_INFO } from '../data/catalog';
import { useSeo } from '../utils/seo';
import { localizeStoreAddress, localizeStoreName, t, tx, type StoreLocale } from '../utils/localization';

function getSections(locale: StoreLocale) {
  if (locale === 'ta') {
    return [
      {
        number: '01',
        title: 'நாங்கள் சேகரிக்கும் தகவல்கள்',
        body: [
          'நீங்கள் காவேரி ஸ்டோர்ஸில் வாடிக்கையாளர் கணக்கை உருவாக்கும்போது அல்லது ஆர்டர் செய்யும்போது, உங்கள் ஆர்டரை வழங்கவும் கணக்கிற்கு உதவவும் தேவையான விவரங்களை மட்டுமே சேகரிக்கிறோம்:',
          '• கணக்கு விவரங்கள்: முழுப்பெயர், மின்னஞ்சல் முகவரி, தொலைபேசி/வாட்ஸ்அப் எண் மற்றும் பாதுகாப்பான கடவுச்சொல்.',
          '• விநியோக விவரங்கள்: தெரு/கிராம முகவரி, நகரம்/ஊர், அஞ்சல் குறியீடு மற்றும் விருப்ப பேக்கிங் குறிப்புகள்.',
          '• ஆர்டர் பதிவுகள்: தேர்ந்தெடுக்கப்பட்ட பொருட்கள், பேக் அளவுகள், எண்ணிக்கை, ஆர்டர் எண், கட்டண விருப்பம் மற்றும் டெலிவரி நிலை.'
        ]
      },
      {
        number: '02',
        title: 'உங்கள் தகவல்களை நாங்கள் எவ்வாறு பயன்படுத்துகிறோம்',
        body: [
          'உங்கள் விவரங்கள் கடை செயல்பாடுகளுக்கு மட்டுமே பயன்படுத்தப்படுகின்றன:',
          '• உங்கள் மளிகை, தானியங்கள், தீவனம், வீட்டு மற்றும் ஹார்டுவேர் ஆர்டர்களை உறுதிப்படுத்த, பேக் செய்ய மற்றும் வழங்க.',
          '• உங்கள் வாடிக்கையாளர் கணக்கில் கடந்த ஆர்டர்கள் மற்றும் சேமித்த விநியோக முகவரியைக் காட்ட.',
          '• இருப்பு நிலை, பேக் மாற்றங்கள் அல்லது டெலிவரி ஒருங்கிணைப்பு குறித்து தொலைபேசி அல்லது வாட்ஸ்அப்பில் தொடர்பு கொள்ள.'
        ]
      },
      {
        number: '03',
        title: 'கட்டணம் & கணக்கு பாதுகாப்பு',
        body: [
          '• மறைகுறியாக்கப்பட்ட பரிமாற்றம்: வாடிக்கையாளர் விவரங்கள் மற்றும் செக்அவுட் கோரிக்கைகள் பாதுகாப்பாக அனுப்பப்பட HTTPS (SSL) பயன்படுத்தப்படுகிறது.',
          '• கடவுச்சொல் பாதுகாப்பு: வாடிக்கையாளர் மற்றும் கடை பணியாளர் கடவுச்சொற்கள் பாதுகாப்பான ஹாஷிங் மூலம் சேமிக்கப்படுகின்றன.',
          '• ஆன்லைன் கட்டணங்கள்: ஆன்லைன் கட்டணப் பரிவர்த்தனைகள் ஒருங்கிணைந்த கட்டண வழங்குநரால் கையாளப்படுகின்றன. காவேரி ஸ்டோர்ஸ் உங்கள் கார்டு எண், CVV அல்லது UPI பின்னை சேமிப்பதில்லை.'
        ]
      },
      {
        number: '04',
        title: 'தரவு வைத்திருப்பு & பகிர்வு',
        body: [
          'காவேரி ஸ்டோர்ஸ் வாடிக்கையாளர் தொடர்பு விவரங்களை மூன்றாம் தரப்பு சந்தைப்படுத்துபவர்களுக்கு விற்பதோ வாடகைக்கு விடுவதோ இல்லை. கடை பணியாளர்கள் ஆர்டர்களை வழங்கவும், நீங்கள் கொள்முதல் வரலாற்றைப் பார்க்கவும் மட்டுமே பதிவுகள் வைக்கப்படுகின்றன.'
        ]
      },
      {
        number: '05',
        title: 'விவரங்களைப் புதுப்பித்தல் & தொடர்பு',
        body: [
          'உங்கள் வாடிக்கையாளர் கணக்கு பக்கத்தில் இருந்து எப்போது வேண்டுமானாலும் உங்கள் பெயர், தொலைபேசி எண் மற்றும் இயல்புநிலை முகவரியைப் புதுப்பிக்கலாம். தனியுரிமை கேள்விகளுக்கு காவேரி ஸ்டோர்ஸை நேரடியாகத் தொடர்பு கொள்ளவும்.'
        ]
      }
    ];
  }

  return [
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
}

export function Privacy() {
  const { locale } = useStore();
  const storeName = localizeStoreName(locale);
  const storeAddress = localizeStoreAddress(locale);
  const sections = getSections(locale);

  useSeo(
    t('privacyPolicy', locale),
    tx(
      locale,
      `Privacy policy explaining how ${STORE_INFO.name}, Vangal, Karur collects, protects, and uses customer account and order details.`,
      `வாங்கல், கரூர் ${storeName} வாடிக்கையாளர் கணக்கு மற்றும் ஆர்டர் விவரங்களை எவ்வாறு சேகரிக்கிறது, பாதுகாக்கிறது மற்றும் பயன்படுத்துகிறது என்பதை விளக்கும் தனியுரிமை கொள்கை.`
    )
  );

  return (
    <div className="bg-canvas pb-14">
      {/* Header Banner */}
      <section className="border-b border-line bg-gradient-to-br from-[#EDF7E8] via-[#F7FAF5] to-[#E5F3DF]">
        <div className="container-page max-w-4xl py-10 sm:py-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted">
            <Link to="/" className="hover:text-brand">{t('home', locale)}</Link>
            <ChevronRightIcon className="h-3.5 w-3.5" />
            <span className="font-semibold text-ink">{t('privacyPolicy', locale)}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-strong">
              <ShieldCheckIcon className="h-3.5 w-3.5" /> {tx(locale, 'Customer Data Protection', 'வாடிக்கையாளர் தரவு பாதுகாப்பு')}
            </span>
            <span className="text-xs text-muted">{tx(locale, 'Effective: November 2026', 'நடைமுறை: நவம்பர் 2026')}</span>
          </div>

          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {t('privacyPolicy', locale)}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            {tx(
              locale,
              `${STORE_INFO.name} respects your privacy and keeps your contact, delivery address, and order details secure.`,
              `${storeName} உங்கள் தனியுரிமையை மதிக்கிறது மற்றும் உங்கள் தொடர்பு, விநியோக முகவரி மற்றும் ஆர்டர் விவரங்களைப் பாதுகாப்பாக வைக்கிறது.`
            )}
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
            <LockIcon className="h-4 w-4 text-brand" /> {tx(locale, 'Store Privacy Contact', 'கடை தனியுரிமை தொடர்பு')}
          </h2>
          <div className="mt-3 grid gap-3 text-sm text-muted sm:grid-cols-2">
            <p className="flex items-start gap-2">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{storeName}, {storeAddress}</span>
            </p>
            <p className="flex items-center gap-2">
              <MailIcon className="h-4 w-4 shrink-0 text-brand" />
              <span>{STORE_INFO.email}</span>
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3 border-t border-line pt-4 text-xs font-semibold">
            <Link to="/terms" className="text-brand hover:underline">
              {tx(locale, 'Read Terms & Conditions →', 'விதிமுறைகள் & நிபந்தனைகளைப் படிக்க →')}
            </Link>
            <Link to="/shipping-returns" className="text-brand hover:underline">
              {t('shippingReturns', locale)} →
            </Link>
            <Link to="/contact" className="text-brand hover:underline">
              {tx(locale, 'Contact Us →', 'தொடர்பு கொள்ள →')}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
