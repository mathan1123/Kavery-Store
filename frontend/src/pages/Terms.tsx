import { Link } from 'react-router-dom';
import { ChevronRightIcon, FileTextIcon, MailIcon, MapPinIcon } from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { STORE_INFO } from '../data/catalog';
import { useSeo } from '../utils/seo';
import { localizeStoreAddress, localizeStoreLocation, localizeStoreName, t, tx, type StoreLocale } from '../utils/localization';

function getTermsSections(locale: StoreLocale) {
  if (locale === 'ta') {
    const storeAddr = localizeStoreAddress('ta');
    return [
      {
        number: '01',
        title: 'கடை எல்லை & தகுதி',
        body: [
          `இந்த ஆன்லைன் கடை ${storeAddr} முகவரியில் அமைந்துள்ள காவேரி ஸ்டோர்ஸால் இயக்கப்படுகிறது. இந்த இணையதளத்தில் உலாவும்போது அல்லது ஆர்டர் செய்யும்போது, இந்த விதிமுறைகள் & நிபந்தனைகளுக்கு நீங்கள் ஒப்புக்கொள்கிறீர்கள்.`,
          'வாங்கல் மற்றும் கரூர் சுற்றுப்புற வாடிக்கையாளர்களுக்கு ஆர்டர்கள் வழங்கப்படுகின்றன. செக்அவுட் செய்யும்போது வாடிக்கையாளர்கள் சரியான பெயர், தொலைபேசி/வாட்ஸ்அப் எண் மற்றும் விநியோக முகவரியை வழங்க வேண்டும்.'
        ]
      },
      {
        number: '02',
        title: 'பொருள் பட்டியல், பேக் அளவுகள் & விலை',
        body: [
          '• விற்பனை விலைகள் தேர்ந்தெடுக்கப்பட்ட பேக் அளவு அல்லது அலகு வகைக்கு (50 கி, 100 கி, 250 கி, 500 கி, 1 கிலோ, 2 கிலோ, 5 கிலோ அல்லது ஹார்டுவேர்/வீட்டு அலகுகள்) இந்திய ரூபாயில் (₹) காட்டப்படுகின்றன.',
          '• ₹0.00 என விலை இடப்பட்ட அல்லது இருப்பில் 0 உள்ள பொருட்கள் விற்பனைக்கு தானாக வெளியிடப்படாது.',
          '• பொருள் படங்கள் மாதிரிக்கானவை; இயற்கை விவசாய தானியங்கள், பருப்பு, மசாலா மற்றும் பிண்ணாக்குகளில் பருவகால நிறம் அல்லது தானிய அளவு சிறிது மாறுபடலாம்.'
        ]
      },
      {
        number: '03',
        title: 'ஆர்டர் உறுதிப்படுத்தல் & வழங்கல்',
        body: [
          '• நீங்கள் செக்அவுட்டை முடிக்கும்போது, உங்கள் ஆர்டருக்கு தனிப்பட்ட ஆர்டர் எண் (எ.கா. KS-...) வழங்கப்பட்டு நிலுவையில் எனப் பதிவு செய்யப்படும்.',
          '• அனைத்து ஆர்டர்களும் காவேரி ஸ்டோர்ஸில் நேரடி இருப்பு சரிபார்ப்புக்கு உட்பட்டவை. கடை பணியாளர்கள் உறுதி செய்யப்பட்டது, பேக் செய்யப்பட்டது, அனுப்பப்பட்டது மற்றும் வழங்கப்பட்டது என நிலையைப் புதுப்பிப்பார்கள்.',
          '• பேக்கிங் செய்வதற்கு முன் ஒரு பொருள் தீர்ந்துவிட்டால், எங்கள் பணியாளர்கள் தொலைபேசி அல்லது வாட்ஸ்அப் மூலம் உங்களைத் தொடர்பு கொள்வார்கள்.'
        ]
      },
      {
        number: '04',
        title: 'கட்டணங்கள் (டெலிவரியில் பணம் & ஆன்லைன் கட்டணம்)',
        body: [
          '• டெலிவரியில் பணம் (COD): பொருள் வழங்கப்படும்போது மொத்த ஆர்டர் தொகையை நேரடியாகச் செலுத்தவும்.',
          '• ஆன்லைன் கட்டணம்: செக்அவுட்டில் எங்கள் ஒருங்கிணைந்த ஆன்லைன் கட்டண நுழைவாயில் மூலம் செலுத்தவும். உறுதிசெய்யப்பட்ட ஆன்லைன் ஆர்டர்கள் உங்கள் ஆர்டர் எண்ணுடன் கட்டணக் குறிப்பையும் பதிவு செய்கின்றன.'
        ]
      },
      {
        number: '05',
        title: 'ரத்து செய்தல், திருப்புதல் & விசாரணைகள்',
        body: [
          '• அனுப்புவதற்கு முன் ஆர்டரை ரத்து செய்ய அல்லது டெலிவரிக்குப் பிறகு சேதமடைந்த அல்லது தவறான பொருளைத் தெரிவிக்க, உங்கள் ஆர்டர் எண்ணுடன் வாட்ஸ்அப்பில் தொடர்பு கொள்ளவும் அல்லது வாங்கல் செக்போஸ்ட் கடைக்கு வரவும்.',
          '• மேலும் டெலிவரி மற்றும் மாற்று விதிகள் எங்கள் டெலிவரி & திருப்பி அனுப்புதல் பக்கத்தில் உள்ளன.'
        ]
      }
    ];
  }

  return [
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
}

export function Terms() {
  const { locale } = useStore();
  const storeName = localizeStoreName(locale);
  const storeAddress = localizeStoreAddress(locale);
  const storeLoc = localizeStoreLocation(locale);
  const termsSections = getTermsSections(locale);

  useSeo(
    t('terms', locale),
    tx(
      locale,
      `Terms and conditions for shopping online with ${STORE_INFO.name}, Vangal, Karur.`,
      `${storeLoc} ${storeName} உடன் ஆன்லைனில் வாங்குவதற்கான விதிமுறைகள் & நிபந்தனைகள்.`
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
            <span className="font-semibold text-ink">{t('terms', locale)}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-strong">
              <FileTextIcon className="h-3.5 w-3.5" /> {tx(locale, 'Store Terms', 'கடை விதிமுறைகள்')}
            </span>
            <span className="text-xs text-muted">{tx(locale, 'Effective: November 2026', 'நடைமுறை: நவம்பர் 2026')}</span>
          </div>

          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {t('terms', locale)}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            {tx(
              locale,
              `Terms governing catalogue pricing, pack sizes, payments, and order fulfilment at ${STORE_INFO.name}, Vangal, Karur.`,
              `${storeLoc} ${storeName} கடையில் பட்டியல் விலை, பேக் அளவுகள், கட்டணங்கள் மற்றும் ஆர்டர் வழங்கல் தொடர்பான விதிமுறைகள்.`
            )}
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
          <h2 className="font-display text-base font-bold text-ink">{tx(locale, 'Store Contact Details', 'கடை தொடர்பு விவரங்கள்')}</h2>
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
            <Link to="/privacy" className="text-brand hover:underline">{t('privacyPolicy', locale)} →</Link>
            <Link to="/shipping-returns" className="text-brand hover:underline">{t('shippingReturns', locale)} →</Link>
            <Link to="/contact" className="text-brand hover:underline">{tx(locale, 'Contact Us →', 'தொடர்பு கொள்ள →')}</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
