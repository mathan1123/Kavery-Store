import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRightIcon,
  CheckCircle2Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClipboardCheckIcon,
  CreditCardIcon,
  LeafIcon,
  PackageIcon,
  ShieldCheckIcon,
  ShoppingCartIcon,
  StoreIcon,
  TruckIcon
} from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { STORE_INFO } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { EASE_SMOOTH, FadeUp, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { useSeo } from '../utils/seo';

const journeySteps = [
  { step: '01', title: 'Browse', desc: 'Category, search & filters', icon: StoreIcon },
  { step: '02', title: 'Select', desc: 'Pack size, qty & stock', icon: PackageIcon },
  { step: '03', title: 'Cart', desc: 'Review items & totals', icon: ShoppingCartIcon },
  { step: '04', title: 'Checkout', desc: 'Address & payment', icon: CreditCardIcon },
  { step: '05', title: 'Confirm', desc: 'Order ID confirmation', icon: ClipboardCheckIcon },
  { step: '06', title: 'Fulfil', desc: 'Store packs & delivers', icon: TruckIcon }
];

export function Home() {
  useSeo(
    'Kavery Stores — Vangal, Karur | Groceries, Millets, Rice, Feed & Essentials',
    'Order grains, millets, rice, pulses, flours, spices, dry fruits, animal feed, household cleaners and hardware online from Kavery Stores, Vangal, Karur.'
  );

  const { categories, products, banners } = useStore();
  const [bannerIdx, setBannerIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  const activeBanners = banners.filter((b) => b.active !== false);
  const heroBanner = activeBanners[bannerIdx % Math.max(1, activeBanners.length)] || activeBanners[0];

  useEffect(() => {
    if (activeBanners.length <= 1 || heroPaused) return;
    const timer = window.setInterval(() => {
      setBannerIdx((prev) => (prev + 1) % activeBanners.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [activeBanners.length, heroPaused]);

  const activeCategories = categories.filter((c) => c.active !== false);
  const featuredCategories = activeCategories.filter((c) => c.featured !== false);
  const displayCategories = featuredCategories.length ? featuredCategories : activeCategories;

  const featuredProducts = products.filter((p) => p.featured).slice(0, 12);

  return (
    <div className="flex flex-col bg-canvas pb-12">
      {/* Full-Width Fresh Green Hero Banner */}
      <section
        className="relative overflow-hidden border-b border-line bg-[#E9F7E8]"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
      >
        {/* Mobile Hero */}
        <div className="md:hidden">
          <div className="relative flex min-h-[420px] justify-center overflow-hidden bg-[#E9F7E8]">
            <AnimatePresence mode="wait">
              <motion.img
                key={heroBanner?.image || 'mobile-hero'}
                src={heroBanner?.image || '/images/kavery-hero.jpg'}
                alt={heroBanner?.title || 'Kavery Stores fresh groceries, grains and essentials'}
                initial={{ opacity: 0.6, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.6 }}
                transition={{ duration: 0.45, ease: EASE_SMOOTH }}
                className="absolute inset-0 h-full w-full object-cover object-[68%_center]"
              />
            </AnimatePresence>
            <div
              className="absolute inset-0 bg-gradient-to-b from-white/55 via-white/45 to-white/95"
              aria-hidden
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={heroBanner?.id || heroBanner?.image || 'mobile-hero-copy'}
                initial={{ opacity: 0, x: -36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
                transition={{ duration: 0.45, ease: EASE_SMOOTH }}
                className="container-page relative z-10 pb-6 pt-12 text-left sm:pt-14"
              >
                <h1 className="font-serif text-2xl font-bold leading-tight text-[#0F3F16] min-[380px]:text-3xl">
                  Fresh Groceries,{' '}
                  <span className="italic text-[#2A8A21]">Grains &amp; Essentials!</span>
                </h1>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {heroBanner?.subtitle ||
                    'Order cleaned millets, heritage rice varieties, spices, cattle feed, household cleaners and selected hardware directly from Kavery Stores.'}
                </p>
                <Link
                  to={heroBanner?.link || '/shop'}
                  className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-[#2A8A21] px-6 text-xs font-bold text-white shadow-sm hover:bg-[#15571E]"
                >
                  {heroBanner?.ctaLabel || 'Browse All Categories'} <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop Hero matching uploaded mockup */}
        <div className="relative hidden min-h-[410px] items-center overflow-hidden md:flex lg:min-h-[470px]">
          <AnimatePresence mode="wait">
            <motion.img
              key={heroBanner?.image || 'desktop-hero'}
              src={heroBanner?.image || '/images/kavery-hero.jpg'}
              alt={heroBanner?.title || 'Kavery Stores fresh groceries, grains and essentials'}
              initial={{ opacity: 0.55, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.55 }}
              transition={{ duration: 0.6, ease: EASE_SMOOTH }}
              className="absolute inset-0 h-full w-full object-cover object-right"
            />
          </AnimatePresence>

          {/* Soft bright white-mint left backdrop so dark green serif headline pops cleanly */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(255, 255, 255, 0.94) 0%, rgba(255, 255, 255, 0.86) 36%, rgba(255, 255, 255, 0.28) 64%, rgba(255, 255, 255, 0) 100%)'
            }}
            aria-hidden
          />

          {activeBanners.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setBannerIdx((i) => (i - 1 + activeBanners.length) % activeBanners.length)}
                aria-label="Previous banner"
                className="absolute left-4 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-ink/55 text-white transition-colors hover:bg-[#2A8A21]"
              >
                <ChevronLeftIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setBannerIdx((i) => (i + 1) % activeBanners.length)}
                aria-label="Next banner"
                className="absolute right-4 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-ink/55 text-white transition-colors hover:bg-[#2A8A21]"
              >
                <ChevronRightIcon className="h-5 w-5" />
              </button>
            </>
          )}

          <div className="container-page relative z-10 py-10 lg:py-14">
            <AnimatePresence mode="wait">
              <motion.div
                key={heroBanner?.id || 'hero-copy'}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: EASE_SMOOTH }}
                className={`max-w-md lg:max-w-lg ${activeBanners.length > 1 ? 'md:pl-12 lg:pl-14' : 'pl-2 lg:pl-6'}`}
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F7E8] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#15571E]">
                  {heroBanner?.badge || `${STORE_INFO.name} · ${STORE_INFO.shortLocation}`}
                </span>
                <h1 className="mt-3 font-serif text-4xl font-bold leading-[1.1] tracking-tight text-[#0F3F16] lg:text-5xl">
                  Fresh Groceries,
                  <span className="mt-1 block italic text-[#2A8A21]">Grains &amp; Essentials!</span>
                </h1>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-[#334155] sm:text-base">
                  {heroBanner?.subtitle ||
                    'Order cleaned millets, heritage rice varieties, spices, cattle feed, household cleaners and selected hardware directly from Kavery Stores.'}
                </p>
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }} className="mt-6 inline-block">
                  <Link
                    to={heroBanner?.link || '/shop'}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#2A8A21] px-7 text-xs font-bold text-white shadow-soft transition-colors hover:bg-[#15571E]"
                  >
                    {heroBanner?.ctaLabel || 'Browse All Categories'}
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {activeBanners.length > 1 && (
            <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
              {activeBanners.map((b, i) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBannerIdx(i)}
                  aria-label={`Show banner ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === bannerIdx % activeBanners.length ? 'w-6 bg-[#2A8A21]' : 'w-2 bg-white/80 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4-Column Trust Bar */}
      <section className="container-page mt-5">
        <StaggerGrid className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-soft min-[460px]:grid-cols-2 lg:grid-cols-4">
          <StaggerItem className="flex items-center gap-3 bg-surface p-3.5 sm:p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F7E8] text-[#2A8A21]">
              <TruckIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-xs font-bold text-ink sm:text-sm">Local Store Fulfilment</p>
              <p className="text-[11px] text-muted">Serving Vangal &amp; Karur</p>
            </div>
          </StaggerItem>
          <StaggerItem className="flex items-center gap-3 bg-surface p-3.5 sm:p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F7E8] text-[#2A8A21]">
              <CheckCircle2Icon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-xs font-bold text-ink sm:text-sm">Cleaned &amp; Graded Stock</p>
              <p className="text-[11px] text-muted">Grains, pulses &amp; feed</p>
            </div>
          </StaggerItem>
          <StaggerItem className="flex items-center gap-3 bg-surface p-3.5 sm:p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F7E8] text-[#2A8A21]">
              <ShieldCheckIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-xs font-bold text-ink sm:text-sm">Secure Payments</p>
              <p className="text-[11px] text-muted">Cash on Delivery &amp; Online</p>
            </div>
          </StaggerItem>
          <StaggerItem className="flex items-center gap-3 bg-surface p-3.5 sm:p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F7E8] text-[#2A8A21]">
              <PackageIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-xs font-bold text-ink sm:text-sm">Pack Size Choices</p>
              <p className="text-[11px] text-muted">50 g to 5 kg &amp; unit packs</p>
            </div>
          </StaggerItem>
        </StaggerGrid>
      </section>

      {/* Shop by Category (4x2 Grid with bottom-right arrow badge) */}
      <FadeUp className="container-page mt-10">
        <section aria-labelledby="categories-heading">
          <div className="flex items-center justify-between pb-4">
            <h2 id="categories-heading" className="font-display text-xl font-extrabold text-ink sm:text-2xl">
              <span className="border-b-2 border-[#2A8A21] pb-0.5 text-[#2A8A21]">Shop</span> by Category
            </h2>
            <Link to="/shop" className="inline-flex items-center gap-1 text-xs font-bold text-[#2A8A21] hover:text-[#15571E]">
              View All <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          <StaggerGrid className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-3.5 md:grid-cols-4">
            {displayCategories.map((c) => (
              <StaggerItem key={c.id}>
                <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.22, ease: EASE_SMOOTH }}>
                  <Link
                    to={`/shop?category=${c.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-2.5 shadow-soft transition-all hover:border-[#2A8A21]/45 hover:shadow-lift"
                  >
                    <div className="card-sheen aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F4F6F3]">
                      <img
                        src={c.image}
                        alt={c.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 px-1.5 pb-1 pt-2.5">
                      <h3 className="line-clamp-2 font-display text-xs font-bold leading-snug text-ink group-hover:text-[#2A8A21] sm:text-sm">
                        {c.name}
                      </h3>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors group-hover:border-[#2A8A21] group-hover:bg-[#2A8A21] group-hover:text-white">
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>
      </FadeUp>

      {/* Featured Products Shelf */}
      <FadeUp className="container-page mt-12">
        <section aria-labelledby="featured-heading">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
            <h2 id="featured-heading" className="flex items-center gap-2 font-display text-xl font-extrabold text-ink sm:text-2xl">
              <LeafIcon className="h-5 w-5 text-[#2A8A21]" /> Featured Products
            </h2>

            <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:w-auto sm:justify-start">
              <div className="scrollbar-hide flex max-w-full gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                <span className="shrink-0 rounded-full border border-[#2A8A21] bg-[#2A8A21] px-3.5 py-1 text-xs font-semibold text-white shadow-sm">
                  Featured picks
                </span>
                {activeCategories.slice(0, 5).map((c) => (
                  <Link
                    key={c.id}
                    to={`/shop?category=${encodeURIComponent(c.slug || c.id)}`}
                    className="shrink-0 rounded-full border border-line bg-surface px-3.5 py-1 text-xs font-semibold text-ink transition-colors hover:border-[#2A8A21]/50"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
              <Link to="/shop" className="ml-2 inline-flex items-center gap-1 text-xs font-bold text-[#2A8A21] hover:text-[#15571E]">
                View All <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key="featured-products"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_SMOOTH }}
              className="grid grid-cols-1 gap-3 min-[350px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
            >
              {featuredProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </motion.div>
          </AnimatePresence>
        </section>
      </FadeUp>

      {/* 3-Column Category Spotlight Banners (Document categories only, matching mockup layout) */}
      <FadeUp className="container-page mt-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            to="/shop?category=rice-pulses-poha"
            className="group relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl bg-[#1E6A1C] p-4 text-white shadow-soft transition-transform hover:-translate-y-0.5 sm:p-5"
          >
            <div className="z-10 min-w-0 flex-1">
              <h3 className="font-display text-base font-extrabold leading-snug sm:text-lg">Heritage Rice &amp; Pulses</h3>
              <p className="mt-1 text-xs text-white/85">Seeraga Samba, Karuppu Kavuni &amp; Urad Dal</p>
              <span className="mt-3.5 inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#15571E] sm:mt-4">
                Shop Now <ArrowRightIcon className="h-3 w-3" />
              </span>
            </div>
            <img
              src="/images/categories/cat-rice.svg"
              alt=""
              className="h-20 w-20 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-24 sm:w-24 xl:h-28 xl:w-28"
            />
          </Link>

          <Link
            to="/shop?category=spices-masalas-condiments"
            className="group relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-amber-200 bg-[#FEF3C7] p-4 text-[#78350F] shadow-soft transition-transform hover:-translate-y-0.5 sm:p-5"
          >
            <div className="z-10 min-w-0 flex-1">
              <h3 className="font-display text-base font-extrabold leading-snug sm:text-lg">Spices, Masalas &amp; Staples</h3>
              <p className="mt-1 text-xs text-[#92400E]">Whole pepper, cardamom, chilli &amp; jaggery</p>
              <span className="mt-3.5 inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#92400E] shadow-sm sm:mt-4">
                Shop Now <ArrowRightIcon className="h-3 w-3" />
              </span>
            </div>
            <img
              src="/images/categories/cat-spices.svg"
              alt=""
              className="h-20 w-20 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-24 sm:w-24 xl:h-28 xl:w-28"
            />
          </Link>

          <Link
            to="/shop?category=animal-feed-oil-cakes-bran"
            className="group relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl bg-[#14532D] p-4 text-white shadow-soft transition-transform hover:-translate-y-0.5 sm:col-span-2 sm:p-5 lg:col-span-1"
          >
            <div className="z-10 min-w-0 flex-1">
              <h3 className="font-display text-base font-extrabold leading-snug sm:text-lg">Animal Feed &amp; Oil Cakes</h3>
              <p className="mt-1 text-xs text-white/85">Groundnut, sesame, coconut cake &amp; bran</p>
              <span className="mt-3.5 inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#14532D] sm:mt-4">
                Shop Now <ArrowRightIcon className="h-3 w-3" />
              </span>
            </div>
            <img
              src="/images/categories/cat-feed.svg"
              alt=""
              className="h-20 w-20 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-24 sm:w-24 xl:h-28 xl:w-28"
            />
          </Link>
        </div>
      </FadeUp>

      {/* Customer Ordering Journey Horizontal Strip */}
      <FadeUp className="container-page mt-10">
        <section
          aria-labelledby="journey-heading"
          className="rounded-2xl border border-line bg-[#EEF3EC] p-5 shadow-soft sm:p-6"
        >
          <div className="grid items-center gap-5 lg:grid-cols-[220px_1fr]">
            <div>
              <h2 id="journey-heading" className="font-display text-base font-extrabold text-ink">
                Customer Ordering Journey
              </h2>
              <p className="mt-1 text-xs text-muted">Simple steps from browsing pack sizes to fulfilment</p>
            </div>

            <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
              {journeySteps.map((s) => (
                <div key={s.step} className="flex items-start gap-2.5 rounded-xl border border-line bg-surface p-3">
                  <s.icon className="mt-0.5 h-5 w-5 shrink-0 text-[#2A8A21]" />
                  <div className="min-w-0">
                    <p className="text-[10px] font-extrabold text-[#2A8A21]">{s.step}</p>
                    <p className="font-display text-xs font-bold text-ink">{s.title}</p>
                    <p className="text-[10px] leading-tight text-muted">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeUp>
    </div>
  );
}
