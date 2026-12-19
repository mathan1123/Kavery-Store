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
import {
  localizeCategoryDescription,
  localizeCategoryName,
  localizeStoreAddress,
  localizeStoreLocation,
  localizeStoreName,
  t,
  tx
} from '../utils/localization';

export function About() {
  const { categories, locale } = useStore();
  const storeName = localizeStoreName(locale);
  const storeAddress = localizeStoreAddress(locale);

  useSeo(
    tx(locale, 'About Kavery Stores', 'காவேரி ஸ்டோர்ஸ் பற்றி'),
    tx(
      locale,
      `About ${STORE_INFO.name} at ${STORE_INFO.address} — online grocery, agricultural grains, millets, pulses, spices, feed, household and selected hardware store.`,
      `${storeAddress} பகுதியில் உள்ள ${storeName} — மளிகை, விவசாய தானியங்கள், சிறுதானியங்கள், பருப்பு, மசாலா, தீவனம், வீட்டு உபயோக மற்றும் தேர்ந்தெடுக்கப்பட்ட ஹார்டுவேர் கடை.`
    )
  );

  const activeCategories = categories.filter((c) => c.active !== false);
  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${STORE_INFO.name}, I would like to know more about your store.`
  )}`;

  return (
    <div className="bg-canvas pb-14">
      <section className="border-b border-line bg-[#E9F7E8]">
        <div className="container-page max-w-6xl py-10 sm:py-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted">
            <Link to="/" className="hover:text-brand">{t('home', locale)}</Link>
            <ChevronRightIcon className="h-3.5 w-3.5" />
            <span className="font-semibold text-ink">{tx(locale, 'About Us', 'எங்களைப் பற்றி')}</span>
          </nav>

          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#15571E] shadow-sm">
            <MapPinIcon className="h-3.5 w-3.5 text-[#2A8A21]" /> {storeName} · {localizeStoreLocation(locale)}
          </span>
          <h1 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#0F3F16] sm:text-4xl">
            {tx(locale, `About ${STORE_INFO.name}`, `${storeName} பற்றி`)}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            {tx(
              locale,
              `Located at ${STORE_INFO.address}, Kavery Stores provides an online storefront for customers in and around Karur to browse groceries, agricultural grains, millets, pulses, spices, animal feed, household & pooja items, and selected hardware anytime.`,
              `${storeAddress} முகவரியில் அமைந்துள்ள காவேரி ஸ்டோர்ஸ், கரூர் மற்றும் சுற்றுப்புற வாடிக்கையாளர்கள் மளிகைப் பொருட்கள், விவசாய தானியங்கள், சிறுதானியங்கள், பருப்பு, மசாலா, கால்நடை தீவனம், வீட்டு & பூஜை பொருட்கள் மற்றும் தேர்ந்தெடுக்கப்பட்ட கருவிகளை எப்போது வேண்டுமானாலும் ஆன்லைனில் பார்க்க வசதியளிக்கிறது.`
            )}
          </p>
        </div>
      </section>

      <div className="container-page max-w-6xl space-y-10 pt-8">
        {/* Store Objectives & Overview */}
        <section className="grid items-center gap-8 rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-8 lg:grid-cols-2">
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2A8A21]">
              {tx(locale, 'Store Overview', 'கடை அறிமுகம்')}
            </p>
            <h2 className="font-serif text-2xl font-bold text-[#0F3F16] sm:text-3xl">
              {tx(locale, 'Wide Catalogue & Simple Online Ordering', 'விரிவான பட்டியல் & எளிய ஆன்லைன் ஆர்டர்')}
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              {tx(
                locale,
                'Our online store makes it simple to search across 8 store categories by keyword and pack size, review selling prices and stock availability, and submit complete orders with your delivery address and payment choice in one place.',
                '8 கடை பிரிவுகளில் பொருட்கள் மற்றும் பேக் அளவு வாரியாகத் தேடவும், விற்பனை விலை மற்றும் இருப்பைப் பார்க்கவும், ஒரே இடத்தில் விநியோக முகவரி மற்றும் கட்டண விருப்பத்துடன் ஆர்டர் செய்யவும் எங்கள் ஆன்லைன் கடை எளிதாக்குகிறது.'
              )}
            </p>
            <ul className="space-y-2.5 pt-1 text-sm text-ink">
              <li className="flex items-start gap-2.5">
                <CheckCircle2Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#2A8A21]" />
                <span>
                  {tx(
                    locale,
                    'Pack and weight variations (50 g, 100 g, 250 g, 500 g, 1 kg, 2 kg, 5 kg & unit packs)',
                    'பேக் மற்றும் எடை வகைகள் (50 கி, 100 கி, 250 கி, 500 கி, 1 கிலோ, 2 கிலோ, 5 கிலோ & தனி பேக்குகள்)'
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#2A8A21]" />
                <span>
                  {tx(
                    locale,
                    'Cash on Delivery and Online Payment gateway support',
                    'டெலிவரியில் பணம் மற்றும் ஆன்லைன் கட்டண வசதி'
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#2A8A21]" />
                <span>
                  {tx(
                    locale,
                    'Instant Order ID confirmation and live order status updates',
                    'உடனடி ஆர்டர் எண் உறுதிப்படுத்தல் மற்றும் நேரடி ஆர்டர் நிலை புதுப்பிப்புகள்'
                  )}
                </span>
              </li>
            </ul>
          </div>

          <div className="overflow-hidden rounded-xl border border-line bg-[#E9F7E8]">
            <img
              src="/images/kavery-hero.jpg"
              alt={tx(locale, 'Kavery Stores grains, rice, spices and groceries', 'காவேரி ஸ்டோர்ஸ் தானியங்கள், அரிசி, மசாலா மற்றும் மளிகைப் பொருட்கள்')}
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
              <h3 className="font-display text-sm font-bold text-ink">{tx(locale, 'Pack Size Selection', 'பேக் அளவு தேர்வு')}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {tx(
                  locale,
                  'Weight and unit variants assigned per product with individual pricing and stock status.',
                  'ஒவ்வொரு பொருளுக்கும் தனித்தனி விலை மற்றும் இருப்பு நிலையுடன் எடை மற்றும் அளவு வகைகள்.'
                )}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-xl border border-line bg-surface p-5 shadow-soft">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F7E8] text-[#2A8A21]">
              <PackageCheckIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-sm font-bold text-ink">{tx(locale, 'Verified Availability', 'உறுதிப்படுத்தப்பட்ட இருப்பு')}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {tx(
                  locale,
                  'Items priced at ₹0.00 or with zero quantity are not published as available for sale.',
                  '₹0.00 விலை அல்லது 0 இருப்பு உள்ள பொருட்கள் விற்பனைக்கு வெளியிடப்படாது.'
                )}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-xl border border-line bg-surface p-5 shadow-soft">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F7E8] text-[#2A8A21]">
              <ShieldCheckIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-sm font-bold text-ink">{tx(locale, 'Secure Checkout', 'பாதுகாப்பான செக்அவுட்')}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {tx(
                  locale,
                  'Customer account order history, delivery address form, Cash on Delivery, and Online Payment.',
                  'வாடிக்கையாளர் கணக்கு ஆர்டர் வரலாறு, முகவரி படிவம், டெலிவரியில் பணம் மற்றும் ஆன்லைன் கட்டணம்.'
                )}
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#2A8A21]">{tx(locale, 'Customer Support', 'வாடிக்கையாளர் உதவி')}</p>
              <h2 className="mt-1 font-display text-xl font-extrabold text-ink sm:text-2xl">
                {tx(locale, 'Store Hours, Delivery & Help', 'கடை நேரம், டெலிவரி & உதவி')}
              </h2>
            </div>
            <Link to="/contact" className="text-xs font-bold text-[#2A8A21] hover:underline">
              {tx(locale, 'Contact the store →', 'கடையைத் தொடர்பு கொள்ள →')}
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-line bg-surface p-5 shadow-soft">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-ink">
                <ClockIcon className="h-4 w-4 text-[#2A8A21]" /> {tx(locale, 'Store Hours', 'கடை திறந்திருக்கும் நேரம்')}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {tx(
                  locale,
                  'Opening hours are not listed yet. Please check with us on WhatsApp before visiting.',
                  'திறக்கும் நேரங்கள் இன்னும் பட்டியலிடப்படவில்லை. கடைக்கு வருவதற்கு முன் வாட்ஸ்அப்பில் உறுதிப்படுத்தவும்.'
                )}
              </p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-5 shadow-soft">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-ink">
                <TruckIcon className="h-4 w-4 text-[#2A8A21]" /> {tx(locale, 'Local Delivery', 'உள்ளூர் டெலிவரி')}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {tx(
                  locale,
                  'We fulfil orders in and around Vangal and Karur. Contact us to confirm delivery availability for your area.',
                  'வாங்கல் மற்றும் கரூர் சுற்றுப்புறங்களில் ஆர்டர்களை வழங்குகிறோம். உங்கள் பகுதிக்கு டெலிவரி உள்ளதா எனத் தொடர்பு கொள்ளவும்.'
                )}
              </p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-5 shadow-soft">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-ink">
                <MessageCircleIcon className="h-4 w-4 text-[#2A8A21]" /> {tx(locale, 'Product & Order Help', 'பொருள் & ஆர்டர் உதவி')}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {tx(
                  locale,
                  'Ask us about product availability, pack sizes or an existing order. Include the product name or Order ID for quicker help.',
                  'பொருள் இருப்பு, பேக் அளவுகள் அல்லது ஆர்டர் பற்றி கேளுங்கள். விரைவான உதவிக்கு பொருளின் பெயர் அல்லது ஆர்டர் எண்ணைக் குறிப்பிடவும்.'
                )}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-surface p-5 shadow-soft sm:p-6">
            <h3 className="font-display text-lg font-bold text-ink">{tx(locale, 'Quick Answers', 'விரைவு பதில்கள்')}</h3>
            <div className="mt-2 grid gap-x-6 divide-y divide-line md:grid-cols-2 md:divide-y-0">
              <details className="border-b border-line py-3 md:border-b-0">
                <summary className="cursor-pointer text-sm font-semibold text-ink">
                  {tx(locale, 'How do I track an order?', 'என் ஆர்டரை எப்படி கண்காணிப்பது?')}
                </summary>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {tx(
                    locale,
                    'Sign in and check your account order history for the latest order status.',
                    'உள்நுழைந்து உங்கள் கணக்கு ஆர்டர் வரலாற்றில் சமீபத்திய ஆர்டர் நிலையைப் பார்க்கவும்.'
                  )}
                </p>
              </details>
              <details className="border-b border-line py-3 md:border-b-0">
                <summary className="cursor-pointer text-sm font-semibold text-ink">
                  {tx(locale, 'What if an item is damaged or incorrect?', 'பொருள் சேதமடைந்தாலோ தவறாக இருந்தாலோ என்ன செய்வது?')}
                </summary>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {tx(
                    locale,
                    'Contact us within 24 hours via WhatsApp or visit the store with your Order ID.',
                    'உங்கள் ஆர்டர் எண்ணுடன் 24 மணி நேரத்திற்குள் வாட்ஸ்அப்பில் தொடர்பு கொள்ளவும் அல்லது கடைக்கு வரவும்.'
                  )}
                </p>
              </details>
            </div>
            <Link to="/shipping-returns" className="mt-2 inline-flex text-xs font-bold text-[#2A8A21] hover:underline">
              {tx(locale, 'See shipping & returns details →', 'டெலிவரி & திருப்பி அனுப்புதல் விவரங்களைப் பார் →')}
            </Link>
          </div>
        </section>

        {/* 8 Store Categories */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-extrabold text-ink sm:text-2xl">
                {tx(locale, 'Product Catalogue & Categories', 'பொருள் பட்டியல் & வகைகள்')}
              </h2>
              <p className="mt-1 text-sm text-muted">
                {tx(
                  locale,
                  `${activeCategories.length} store departments available across our online catalogue.`,
                  `எங்கள் ஆன்லைன் பட்டியலில் ${activeCategories.length} கடை பிரிவுகள் உள்ளன.`
                )}
              </p>
            </div>
            <Link to="/shop" className="text-xs font-bold text-[#2A8A21] hover:underline">
              {tx(locale, 'Browse Full Catalogue →', 'முழு பட்டியலையும் பார் →')}
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {activeCategories.map((c) => {
              const catName = localizeCategoryName(c.slug || c.id || c.name, locale, c.name);
              const catDesc = localizeCategoryDescription(c.slug || c.id || c.name, c.description, locale);
              return (
              <Link
                key={c.id}
                to={`/shop?category=${c.slug}`}
                className="group flex flex-col rounded-xl border border-line bg-surface p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:border-[#2A8A21]/50"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={c.image}
                    alt={catName}
                    className="h-12 w-12 shrink-0 rounded-lg border border-line bg-[#F6F8F5] object-cover"
                  />
                  <h3 className="font-display text-sm font-bold text-ink group-hover:text-[#2A8A21]">{catName}</h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted">{catDesc}</p>
              </Link>
              );
            })}
          </div>
        </section>

        {/* Store Address & Map */}
        <section className="grid items-stretch gap-6 rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-8 lg:grid-cols-[1fr_1.15fr]">
          <div className="flex flex-col justify-between space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#2A8A21]">{tx(locale, 'Store Location', 'கடை முகவரி')}</p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-ink">{storeName}</h2>
              <p className="mt-3 flex items-start gap-2.5 text-sm text-muted">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#2A8A21]" />
                <span>{storeAddress}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#2A8A21] px-5 text-xs font-bold text-white hover:bg-[#15571E]"
              >
                {tx(locale, 'Browse Products', 'பொருட்களைப் பார்')} <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href={STORE_INFO.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 text-xs font-bold text-ink hover:border-[#2A8A21] hover:text-[#2A8A21]"
              >
                <ExternalLinkIcon className="h-4 w-4" /> {tx(locale, 'Open in Maps', 'வரைபடத்தில் திற')}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-emerald-200 bg-[#E9F7E8] px-4 text-xs font-bold text-[#15571E] hover:bg-emerald-100"
              >
                <MessageCircleIcon className="h-4 w-4" /> {tx(locale, 'WhatsApp', 'வாட்ஸ்அப்')}
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-line bg-canvas">
            <iframe
              title={tx(locale, 'Kavery Stores Location Map — Vangal, Karur', 'காவேரி ஸ்டோர்ஸ் இருப்பிட வரைபடம் — வாங்கல், கரூர்')}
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
