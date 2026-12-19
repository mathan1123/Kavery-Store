import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRightIcon,
  Edit3Icon,
  EyeIcon,
  EyeOffIcon,
  ImageIcon,
  LayoutGridIcon,
  MegaphoneIcon,
  PlusIcon,
  SearchIcon,
  SparklesIcon,
  StarIcon,
  Trash2Icon,
  UploadIcon
} from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../../contexts/StoreContext';
import { defaultSpotlightBanners } from '../../data/catalog';
import { FormField } from '../../components/FormField';
import { resolveProductImage, uploadProductImage } from '../../lib/api';
import { getSpotlightThemeStyle, SPOTLIGHT_THEMES } from '../../utils/banners';
import { useSeo } from '../../utils/seo';
import {
  getProductSearchableTamil,
  localizeBanner,
  localizeCategoryName,
  localizeProductName,
  t,
  tx
} from '../../utils/localization';
import type { HomeBanner, SpotlightTheme } from '../../types/store';

const DEFAULT_HERO_IMAGE = '/images/hero-fresh-groceries.jpg';
const DEFAULT_SPOTLIGHT_IMAGE = '/images/categories/cat-rice.svg';

type ContentTab = 'hero' | 'spotlight' | 'featured';

export function AdminContent() {
  const {
    adminBanners,
    addBanner,
    updateBanner,
    deleteBanner,
    adminProducts,
    categories,
    updateProductInventory,
    locale
  } = useStore();
  useSeo(tx(locale, 'Content & Banners — Admin', 'உள்ளடக்கம் & பேனர்கள் — நிர்வாகம்'));

  const [activeTab, setActiveTab] = useState<ContentTab>('hero');

  const heroBanners = useMemo(
    () => adminBanners.filter((b) => b.placement !== 'spotlight'),
    [adminBanners]
  );
  const spotlightBanners = useMemo(
    () => adminBanners.filter((b) => b.placement === 'spotlight'),
    [adminBanners]
  );

  // Hero Banner form state
  const heroTitleRef = useRef<HTMLInputElement>(null);
  const nextHeroOrder = useMemo(
    () => Math.max(0, ...heroBanners.map((b) => Number(b.order) || 0)) + 1,
    [heroBanners]
  );
  const [editingHero, setEditingHero] = useState<HomeBanner | null>(null);
  const [heroTitle, setHeroTitle] = useState('');
  const [heroTitleTa, setHeroTitleTa] = useState('');
  const [heroSubtitle, setHeroSubtitle] = useState('');
  const [heroSubtitleTa, setHeroSubtitleTa] = useState('');
  const [heroBadge, setHeroBadge] = useState('');
  const [heroBadgeTa, setHeroBadgeTa] = useState('');
  const [heroImage, setHeroImage] = useState(DEFAULT_HERO_IMAGE);
  const [heroLink, setHeroLink] = useState('/shop');
  const [heroCta, setHeroCta] = useState('Shop Now');
  const [heroCtaTa, setHeroCtaTa] = useState('');
  const [heroOrder, setHeroOrder] = useState(nextHeroOrder);
  const [heroActive, setHeroActive] = useState(true);
  const [savingHero, setSavingHero] = useState(false);
  const [uploadingHero, setUploadingHero] = useState(false);

  // Spotlight Card Banner form state
  const spotlightTitleRef = useRef<HTMLInputElement>(null);
  const nextSpotlightOrder = useMemo(
    () => Math.max(0, ...spotlightBanners.map((b) => Number(b.order) || 0)) + 1,
    [spotlightBanners]
  );
  const [editingSpotlight, setEditingSpotlight] = useState<HomeBanner | null>(null);
  const [spotTitle, setSpotTitle] = useState('');
  const [spotTitleTa, setSpotTitleTa] = useState('');
  const [spotSubtitle, setSpotSubtitle] = useState('');
  const [spotSubtitleTa, setSpotSubtitleTa] = useState('');
  const [spotImage, setSpotImage] = useState(DEFAULT_SPOTLIGHT_IMAGE);
  const [spotLink, setSpotLink] = useState('/shop');
  const [spotCta, setSpotCta] = useState('Shop Now');
  const [spotCtaTa, setSpotCtaTa] = useState('');
  const [spotTheme, setSpotTheme] = useState<SpotlightTheme>('green');
  const [spotOrder, setSpotOrder] = useState(nextSpotlightOrder);
  const [spotActive, setSpotActive] = useState(true);
  const [savingSpot, setSavingSpot] = useState(false);
  const [uploadingSpot, setUploadingSpot] = useState(false);
  const [seedingSpotlight, setSeedingSpotlight] = useState(false);

  // Shared toggle & Featured Products state
  const [togglingBannerId, setTogglingBannerId] = useState<string | null>(null);
  const [togglingProductId, setTogglingProductId] = useState<string | null>(null);
  const [prodQuery, setProdQuery] = useState('');
  const [prodCat, setProdCat] = useState('all');
  const [featuredFilter, setFeaturedFilter] = useState<'all' | 'featured'>('all');

  useEffect(() => {
    if (!editingHero) setHeroOrder(nextHeroOrder);
  }, [editingHero, nextHeroOrder]);

  useEffect(() => {
    if (!editingSpotlight) setSpotOrder(nextSpotlightOrder);
  }, [editingSpotlight, nextSpotlightOrder]);

  const presetDestinations = useMemo(
    () => new Set(['/shop', ...categories.map((c) => `/shop?category=${c.slug}`)]),
    [categories]
  );

  const resetHero = () => {
    setEditingHero(null);
    setHeroTitle('');
    setHeroTitleTa('');
    setHeroSubtitle('');
    setHeroSubtitleTa('');
    setHeroBadge('');
    setHeroBadgeTa('');
    setHeroImage(DEFAULT_HERO_IMAGE);
    setHeroLink('/shop');
    setHeroCta('Shop Now');
    setHeroCtaTa('');
    setHeroOrder(nextHeroOrder);
    setHeroActive(true);
  };

  const startEditHero = (b: HomeBanner) => {
    setActiveTab('hero');
    setEditingHero(b);
    setHeroTitle(b.title);
    setHeroTitleTa(b.titleTa || '');
    setHeroSubtitle(b.subtitle || '');
    setHeroSubtitleTa(b.subtitleTa || '');
    setHeroBadge(b.badge || '');
    setHeroBadgeTa(b.badgeTa || '');
    setHeroImage(b.image || DEFAULT_HERO_IMAGE);
    setHeroLink(b.link || '/shop');
    setHeroCta(b.ctaLabel || 'Shop Now');
    setHeroCtaTa(b.ctaLabelTa || '');
    setHeroOrder(b.order || 1);
    setHeroActive(b.active !== false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => heroTitleRef.current?.focus(), 180);
  };

  const resetSpotlight = () => {
    setEditingSpotlight(null);
    setSpotTitle('');
    setSpotTitleTa('');
    setSpotSubtitle('');
    setSpotSubtitleTa('');
    setSpotImage(DEFAULT_SPOTLIGHT_IMAGE);
    setSpotLink('/shop');
    setSpotCta('Shop Now');
    setSpotCtaTa('');
    setSpotTheme('green');
    setSpotOrder(nextSpotlightOrder);
    setSpotActive(true);
  };

  const startEditSpotlight = (b: HomeBanner) => {
    setActiveTab('spotlight');
    setEditingSpotlight(b);
    setSpotTitle(b.title);
    setSpotTitleTa(b.titleTa || '');
    setSpotSubtitle(b.subtitle || '');
    setSpotSubtitleTa(b.subtitleTa || '');
    setSpotImage(b.image || DEFAULT_SPOTLIGHT_IMAGE);
    setSpotLink(b.link || '/shop');
    setSpotCta(b.ctaLabel || 'Shop Now');
    setSpotCtaTa(b.ctaLabelTa || '');
    setSpotTheme(b.theme || 'green');
    setSpotOrder(b.order || 1);
    setSpotActive(b.active !== false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => spotlightTitleRef.current?.focus(), 180);
  };

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: 'hero' | 'spotlight'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (target === 'hero') setUploadingHero(true);
    else setUploadingSpot(true);
    try {
      const res = await uploadProductImage(file);
      if (target === 'hero') setHeroImage(res.image);
      else setSpotImage(res.image);
      toast.success(tx(locale, 'Banner image uploaded', 'பேனர் படம் பதிவேற்றப்பட்டது'));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : tx(locale, 'Image upload failed', 'படம் பதிவேற்றம் தோல்வி'));
    } finally {
      if (target === 'hero') setUploadingHero(false);
      else setUploadingSpot(false);
      e.target.value = '';
    }
  };

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroTitle.trim()) {
      toast.error(tx(locale, 'Banner headline is required', 'பேனர் தலைப்பு தேவை'));
      return;
    }
    setSavingHero(true);
    try {
      const payload = {
        placement: 'hero' as const,
        theme: 'green' as const,
        title: heroTitle.trim(),
        titleTa: heroTitleTa.trim(),
        subtitle: heroSubtitle.trim(),
        subtitleTa: heroSubtitleTa.trim(),
        badge: heroBadge.trim(),
        badgeTa: heroBadgeTa.trim(),
        image: heroImage.trim() || DEFAULT_HERO_IMAGE,
        link: heroLink.trim() || '/shop',
        ctaLabel: heroCta.trim() || 'Shop Now',
        ctaLabelTa: heroCtaTa.trim(),
        order: Number(heroOrder) || 1,
        active: heroActive
      };
      if (editingHero) {
        await updateBanner(editingHero._id || editingHero.id, payload);
        toast.success(tx(locale, 'Homepage banner updated', 'முகப்பு பேனர் புதுப்பிக்கப்பட்டது'));
      } else {
        await addBanner(payload);
        toast.success(tx(locale, 'Homepage banner added', 'முகப்பு பேனர் சேர்க்கப்பட்டது'));
      }
      resetHero();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : tx(locale, 'Could not save banner', 'பேனரைச் சேமிக்க முடியவில்லை'));
    } finally {
      setSavingHero(false);
    }
  };

  const handleSpotlightSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!spotTitle.trim()) {
      toast.error(tx(locale, 'Spotlight banner title is required', 'சிறப்பு பேனர் தலைப்பு தேவை'));
      return;
    }
    setSavingSpot(true);
    try {
      const payload = {
        placement: 'spotlight' as const,
        theme: spotTheme,
        title: spotTitle.trim(),
        titleTa: spotTitleTa.trim(),
        subtitle: spotSubtitle.trim(),
        subtitleTa: spotSubtitleTa.trim(),
        badge: '',
        image: spotImage.trim() || DEFAULT_SPOTLIGHT_IMAGE,
        link: spotLink.trim() || '/shop',
        ctaLabel: spotCta.trim() || 'Shop Now',
        ctaLabelTa: spotCtaTa.trim(),
        order: Number(spotOrder) || 1,
        active: spotActive
      };
      if (editingSpotlight) {
        await updateBanner(editingSpotlight._id || editingSpotlight.id, payload);
        toast.success(tx(locale, 'Spotlight banner updated', 'சிறப்பு பேனர் புதுப்பிக்கப்பட்டது'));
      } else {
        await addBanner(payload);
        toast.success(tx(locale, 'Spotlight banner added', 'சிறப்பு பேனர் சேர்க்கப்பட்டது'));
      }
      resetSpotlight();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : tx(locale, 'Could not save spotlight banner', 'சிறப்பு பேனரைச் சேமிக்க முடியவில்லை')
      );
    } finally {
      setSavingSpot(false);
    }
  };

  const handleLoadDefaultSpotlight = async () => {
    setSeedingSpotlight(true);
    try {
      for (const b of defaultSpotlightBanners) {
        await addBanner({
          placement: 'spotlight',
          theme: b.theme,
          title: b.title,
          subtitle: b.subtitle,
          badge: '',
          image: b.image,
          link: b.link,
          ctaLabel: b.ctaLabel,
          order: b.order,
          active: true
        });
      }
      toast.success(tx(locale, 'Default 3 spotlight banners loaded', 'இயல்புநிலை 3 சிறப்பு பேனர்கள் சேர்க்கப்பட்டன'));
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : tx(locale, 'Could not load default spotlight banners', 'இயல்புநிலை சிறப்பு பேனர்களை ஏற்ற முடியவில்லை')
      );
    } finally {
      setSeedingSpotlight(false);
    }
  };

  const toggleBannerActive = async (b: HomeBanner) => {
    const id = b._id || b.id;
    setTogglingBannerId(id);
    try {
      await updateBanner(id, { active: b.active === false });
      toast.success(
        b.active === false
          ? tx(locale, 'Banner is now visible on homepage', 'பேனர் இப்போது முகப்பில் தெரியும்')
          : tx(locale, 'Banner hidden from homepage', 'பேனர் முகப்பிலிருந்து மறைக்கப்பட்டது')
      );
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : tx(locale, 'Could not update banner visibility', 'பேனர் நிலையைப் புதுப்பிக்க முடியவில்லை')
      );
    } finally {
      setTogglingBannerId(null);
    }
  };

  const handleDeleteBanner = async (b: HomeBanner) => {
    const bTitle = localizeBanner(b, locale)?.title || b.title;
    if (!window.confirm(tx(locale, `Delete banner "${bTitle}"?`, `"${bTitle}" பேனரை நீக்கவா?`))) return;
    try {
      await deleteBanner(b._id || b.id);
      if (editingHero && (editingHero._id || editingHero.id) === (b._id || b.id)) resetHero();
      if (editingSpotlight && (editingSpotlight._id || editingSpotlight.id) === (b._id || b.id)) resetSpotlight();
      toast.success(tx(locale, 'Banner deleted', 'பேனர் நீக்கப்பட்டது'));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : tx(locale, 'Could not delete banner', 'பேனரை நீக்க முடியவில்லை'));
    }
  };

  const toggleFeaturedProduct = async (productId: string, nextFeatured: boolean) => {
    setTogglingProductId(productId);
    try {
      await updateProductInventory(productId, { featured: nextFeatured });
      toast.success(
        nextFeatured
          ? tx(locale, 'Marked as featured on homepage', 'முகப்பு சிறப்புப் பொருளாக சேர்க்கப்பட்டது')
          : tx(locale, 'Removed from homepage featured', 'முகப்பு சிறப்புப் பொருட்களிலிருந்து நீக்கப்பட்டது')
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : tx(locale, 'Could not update product', 'பொருளைப் புதுப்பிக்க முடியவில்லை'));
    } finally {
      setTogglingProductId(null);
    }
  };

  const publishedProducts = useMemo(
    () => adminProducts.filter((p) => p.published && p.price > 0),
    [adminProducts]
  );

  const featuredCount = useMemo(
    () => publishedProducts.filter((p) => p.featured).length,
    [publishedProducts]
  );

  const filteredProducts = useMemo(
    () =>
      publishedProducts.filter((p) => {
        if (featuredFilter === 'featured' && !p.featured) return false;
        if (prodCat !== 'all' && p.category !== prodCat) return false;
        if (prodQuery.trim()) {
          const q = prodQuery.trim().toLowerCase();
          const hay = getProductSearchableTamil(p.id, p.name, p.description, p.category, p.unitNote);
          if (!hay.includes(q)) return false;
        }
        return true;
      }),
    [publishedProducts, featuredFilter, prodCat, prodQuery]
  );

  const spotlightPreviewStyle = getSpotlightThemeStyle(spotTheme);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
            {tx(locale, 'Content & Banners', 'உள்ளடக்கம் & பேனர்கள்')}
          </h1>
          <p className="text-xs text-slate-500">
            {tx(locale, 'dashboard', 'முகப்பு')} /{' '}
            <span className="font-semibold text-emerald-700">
              {tx(locale, 'content & featured', 'உள்ளடக்கம் & சிறப்புப் பொருட்கள்')}
            </span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold">
            {heroBanners.filter((b) => b.active !== false).length} {tx(locale, 'Hero Banners', 'முகப்பு பேனர்கள்')}
          </span>
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold">
            {spotlightBanners.filter((b) => b.active !== false).length} {tx(locale, 'Spotlight Cards', 'சிறப்பு அட்டைகள்')}
          </span>
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold">
            {featuredCount} {tx(locale, 'Featured Products', 'சிறப்புப் பொருட்கள்')}
          </span>
        </div>
      </div>

      {/* Section Switcher Tabs */}
      <div className="grid grid-cols-1 gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm sm:grid-cols-3">
        <button
          type="button"
          onClick={() => setActiveTab('hero')}
          className={`flex w-full items-center justify-between gap-2 rounded-lg px-3.5 py-2.5 text-left text-xs font-bold transition-colors sm:justify-center sm:text-center ${
            activeTab === 'hero'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <span className="flex min-w-0 items-center gap-2">
            <MegaphoneIcon className="h-4 w-4 shrink-0" />
            <span className="truncate">{tx(locale, 'Hero Carousel Banners', 'முகப்பு பேனர்கள்')}</span>
          </span>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] ${
              activeTab === 'hero' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {heroBanners.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('spotlight')}
          className={`flex w-full items-center justify-between gap-2 rounded-lg px-3.5 py-2.5 text-left text-xs font-bold transition-colors sm:justify-center sm:text-center ${
            activeTab === 'spotlight'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <span className="flex min-w-0 items-center gap-2">
            <LayoutGridIcon className="h-4 w-4 shrink-0" />
            <span className="truncate">{tx(locale, 'Spotlight Offer Cards', 'சிறப்பு சலுகை பேனர்கள்')}</span>
          </span>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] ${
              activeTab === 'spotlight' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {spotlightBanners.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('featured')}
          className={`flex w-full items-center justify-between gap-2 rounded-lg px-3.5 py-2.5 text-left text-xs font-bold transition-colors sm:justify-center sm:text-center ${
            activeTab === 'featured'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <span className="flex min-w-0 items-center gap-2">
            <StarIcon className="h-4 w-4 shrink-0" />
            <span className="truncate">{tx(locale, 'Featured Products', 'சிறப்புப் பொருட்கள்')}</span>
          </span>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] ${
              activeTab === 'featured' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {featuredCount}
          </span>
        </button>
      </div>

      {/* TAB 1: HERO CAROUSEL BANNERS */}
      {activeTab === 'hero' && (
        <div className="space-y-6">
          <form onSubmit={handleHeroSubmit} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  {editingHero ? tx(locale, 'Edit Homepage Banner', 'முகப்பு பேனரைத் திருத்து') : tx(locale, 'Add Homepage Banner', 'முகப்பு பேனர் சேர்')}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {tx(
                    locale,
                    'Configure the top hero slider headline, call-to-action link, image and visibility shown on the storefront homepage.',
                    'கடை முகப்பு பக்கத்தின் மேல் பகுதியில் காட்டப்படும் தலைப்பு, இணைப்பு, படம் மற்றும் பார்வை நிலையை உள்ளமைக்கவும்.'
                  )}
                </p>
              </div>
              {editingHero && (
                <button
                  type="button"
                  onClick={resetHero}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                >
                  + {tx(locale, 'Switch to New Banner', 'புதிய பேனர் சேர்')}
                </button>
              )}
            </div>

            <div className="mt-5 grid items-start gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="space-y-4">
                <FormField label={tx(locale, 'Banner headline', 'பேனர் தலைப்பு')} id="ban-title" required>
                  <input
                    ref={heroTitleRef}
                    id="ban-title"
                    required
                    value={heroTitle}
                    onChange={(e) => setHeroTitle(e.target.value)}
                    className="input"
                    placeholder={tx(locale, 'e.g. Fresh Grains, Millets & Everyday Groceries', 'எ.கா. புதிய தானியங்கள், சிறுதானியங்கள் & மளிகை')}
                  />
                </FormField>

                <FormField label={tx(locale, 'Tamil headline', 'தமிழ் தலைப்பு')} id="ban-title-ta">
                  <input
                    id="ban-title-ta"
                    value={heroTitleTa}
                    onChange={(e) => setHeroTitleTa(e.target.value)}
                    className="input"
                    lang="ta"
                    placeholder="தமிழ் தலைப்பு"
                  />
                </FormField>

                <FormField label={tx(locale, 'Subtitle', 'துணைத் தலைப்பு')} id="ban-sub">
                  <textarea
                    id="ban-sub"
                    rows={2}
                    value={heroSubtitle}
                    onChange={(e) => setHeroSubtitle(e.target.value)}
                    className="input"
                    placeholder={tx(locale, 'Short description displayed below the headline', 'தலைப்புக்குக் கீழே காட்டப்படும் சுருக்கமான விளக்கம்')}
                  />
                </FormField>

                <FormField label={tx(locale, 'Tamil subtitle', 'தமிழ் துணைத் தலைப்பு')} id="ban-sub-ta">
                  <textarea
                    id="ban-sub-ta"
                    rows={2}
                    value={heroSubtitleTa}
                    onChange={(e) => setHeroSubtitleTa(e.target.value)}
                    className="input"
                    lang="ta"
                    placeholder="தமிழ் துணைத் தலைப்பு"
                  />
                </FormField>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField label={tx(locale, 'Badge text', 'பேட்ஜ் உரை')} id="ban-badge">
                    <input
                      id="ban-badge"
                      value={heroBadge}
                      onChange={(e) => setHeroBadge(e.target.value)}
                      className="input"
                      placeholder={tx(locale, 'Kavery Stores', 'காவேரி ஸ்டோர்ஸ்')}
                    />
                  </FormField>
                  <FormField label={tx(locale, 'Button label', 'பொத்தான் உரை')} id="ban-cta">
                    <input
                      id="ban-cta"
                      value={heroCta}
                      onChange={(e) => setHeroCta(e.target.value)}
                      className="input"
                      placeholder={t('shopNow', locale)}
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField label={tx(locale, 'Tamil badge text', 'தமிழ் பேட்ஜ் உரை')} id="ban-badge-ta">
                    <input
                      id="ban-badge-ta"
                      value={heroBadgeTa}
                      onChange={(e) => setHeroBadgeTa(e.target.value)}
                      className="input"
                      lang="ta"
                      placeholder="தமிழ் பேட்ஜ் உரை"
                    />
                  </FormField>
                  <FormField label={tx(locale, 'Tamil button label', 'தமிழ் பொத்தான் உரை')} id="ban-cta-ta">
                    <input
                      id="ban-cta-ta"
                      value={heroCtaTa}
                      onChange={(e) => setHeroCtaTa(e.target.value)}
                      className="input"
                      lang="ta"
                      placeholder="தமிழ் பொத்தான் உரை"
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField label={tx(locale, 'Target link', 'இலக்கு இணைப்பு')} id="ban-link">
                    <input
                      id="ban-link"
                      value={heroLink}
                      onChange={(e) => setHeroLink(e.target.value)}
                      className="input"
                      placeholder="/shop"
                    />
                  </FormField>
                  <FormField label={tx(locale, 'Quick destination', 'விரைவு இலக்கு')} id="ban-preset-link">
                    <select
                      id="ban-preset-link"
                      value={presetDestinations.has(heroLink) ? heroLink : ''}
                      onChange={(e) => {
                        if (e.target.value) setHeroLink(e.target.value);
                      }}
                      className="input"
                    >
                      <option value="">{tx(locale, 'Choose storefront page...', 'கடை பக்கத்தைத் தேர்ந்தெடுக்கவும்...')}</option>
                      <option value="/shop">{t('allProducts', locale)} (/shop)</option>
                      {categories.map((c) => (
                        <option key={c.slug} value={`/shop?category=${c.slug}`}>
                          {tx(locale, 'Category', 'வகை')}: {localizeCategoryName(c.slug || c.id || c.name, locale, c.name)}
                        </option>
                      ))}
                    </select>
                  </FormField>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-end">
                  <FormField label={tx(locale, 'Display order', 'காட்சி வரிசை')} id="ban-order">
                    <input
                      id="ban-order"
                      type="number"
                      min={1}
                      value={heroOrder}
                      onChange={(e) => setHeroOrder(Number(e.target.value))}
                      className="input"
                    />
                  </FormField>

                  <label className="flex h-11 cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-medium text-slate-700 hover:border-emerald-500">
                    <input
                      type="checkbox"
                      checked={heroActive}
                      onChange={(e) => setHeroActive(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    {tx(locale, 'Visible on homepage', 'முகப்பில் காண்பி')}
                  </label>
                </div>
              </div>

              <div className="space-y-4">
                <FormField label={tx(locale, 'Banner image (upload or path)', 'பேனர் படம் (பதிவேற்று அல்லது இணைப்பு)')} id="ban-img">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <input
                      id="ban-img"
                      value={heroImage}
                      onChange={(e) => setHeroImage(e.target.value)}
                      className="input min-w-0 flex-1"
                      placeholder="/images/hero-fresh-groceries.jpg"
                    />
                    <label className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 text-xs font-semibold text-slate-700 hover:border-emerald-500 hover:text-emerald-700">
                      <UploadIcon className="h-4 w-4" />
                      {uploadingHero ? tx(locale, 'Uploading...', 'பதிவேற்றுகிறது...') : tx(locale, 'Upload', 'பதிவேற்று')}
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        className="hidden"
                        onChange={(e) => handleImageUpload(e, 'hero')}
                        disabled={uploadingHero}
                      />
                    </label>
                  </div>
                </FormField>

                <div>
                  <p className="mb-1.5 text-xs font-medium text-slate-500">{tx(locale, 'Quick visual presets', 'விரைவு படத் தேர்வுகள்')}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setHeroImage('/images/hero-fresh-groceries.jpg')}
                      className={`h-9 rounded-lg border px-2 text-xs font-medium transition-colors ${
                        heroImage === '/images/hero-fresh-groceries.jpg' || heroImage === '/images/kavery-hero.jpg'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-500'
                      }`}
                    >
                      {tx(locale, 'Fresh Groceries', 'புதிய மளிகை')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroImage('/hero/hero-wide-grocery.jpg')}
                      className={`h-9 rounded-lg border px-2 text-xs font-medium transition-colors ${
                        heroImage === '/hero/hero-wide-grocery.jpg' || heroImage === '/images/hero-heritage-rice.jpg'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-500'
                      }`}
                    >
                      {tx(locale, 'Store Display', 'கடை காட்சி')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroImage('/images/categories/cat-rice.svg')}
                      className={`h-9 rounded-lg border px-2 text-xs font-medium transition-colors ${
                        heroImage === '/images/categories/cat-rice.svg'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-500'
                      }`}
                    >
                      {tx(locale, 'Rice & Pulses', 'அரிசி & பருப்பு')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroImage('/images/categories/cat-grains.jpg')}
                      className={`h-9 rounded-lg border px-2 text-xs font-medium transition-colors ${
                        heroImage === '/images/categories/cat-grains.jpg' || heroImage === '/images/categories/cat-grains.svg'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-500'
                      }`}
                    >
                      {tx(locale, 'Grains & Millets', 'தானியங்கள் & சிறுதானியங்கள்')}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <ImageIcon className="h-3.5 w-3.5" /> {tx(locale, 'Live Preview', 'நேரடி முன்னோட்டம்')}
                  </p>
                  <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-[#0F2417]">
                    <img
                      src={resolveProductImage(heroImage || DEFAULT_HERO_IMAGE)}
                      alt={tx(locale, 'Banner preview', 'பேனர் முன்னோட்டம்')}
                      className="aspect-[16/9] w-full object-cover object-right"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(8, 20, 13, 0.88) 0%, rgba(8, 20, 13, 0.72) 48%, rgba(8, 20, 13, 0) 100%)'
                      }}
                      aria-hidden
                    />
                    <div className="absolute inset-0 flex flex-col justify-center p-4 text-white">
                      <div className="max-w-[75%]">
                        {heroBadge && (
                          <span className="inline-block rounded-full bg-white/95 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-800">
                            {heroBadge}
                          </span>
                        )}
                        <p className="mt-2 line-clamp-2 font-serif text-base font-semibold leading-snug">
                          {heroTitle || tx(locale, 'Banner headline preview', 'பேனர் தலைப்பு முன்னோட்டம்')}
                        </p>
                        <p className="mt-1 line-clamp-2 text-[11px] text-white/85">
                          {heroSubtitle || tx(locale, 'Short description displayed below the headline', 'தலைப்புக்குக் கீழே காட்டப்படும் சுருக்கமான விளக்கம்')}
                        </p>
                        <span className="mt-3 inline-block rounded-md bg-emerald-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                          {heroCta || t('shopNow', locale)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
              {editingHero && (
                <button
                  type="button"
                  onClick={resetHero}
                  className="h-10 rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {tx(locale, 'Cancel', 'ரத்து செய்')}
                </button>
              )}
              <button
                type="submit"
                disabled={savingHero}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-emerald-600 px-5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                <PlusIcon className="h-4 w-4" />
                {savingHero
                  ? tx(locale, 'Saving...', 'சேமிக்கப்படுகிறது...')
                  : editingHero
                    ? tx(locale, 'Update Banner', 'பேனரைப் புதுப்பி')
                    : tx(locale, 'Add Banner', 'பேனர் சேர்')}
              </button>
            </div>
          </form>

          <section className="space-y-3">
            <h2 className="font-display text-base font-bold text-slate-900">
              {tx(locale, 'Configured Hero Banners', 'அமைக்கப்பட்ட முகப்பு பேனர்கள்')} ({heroBanners.length})
            </h2>

            {heroBanners.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 shadow-sm">
                {tx(
                  locale,
                  'No homepage hero banners configured yet. Use the form above to add your first banner.',
                  'இன்னும் முகப்பு பேனர்கள் எதுவும் அமைக்கப்படவில்லை. உங்கள் முதல் பேனரைச் சேர்க்க மேலே உள்ள படிவத்தைப் பயன்படுத்தவும்.'
                )}
              </div>
            ) : (
              <div className="grid gap-4 xl:grid-cols-2">
                {heroBanners.map((b) => {
                  const id = b._id || b.id;
                  const isEditing = editingHero && (editingHero._id || editingHero.id) === id;
                  const lb = localizeBanner(b, locale);
                  return (
                    <article
                      key={id}
                      className={`flex flex-col justify-between gap-4 rounded-xl border bg-white p-4 shadow-sm sm:flex-row sm:items-center ${
                        isEditing ? 'border-emerald-500 ring-2 ring-emerald-500/15' : 'border-slate-200'
                      }`}
                    >
                      <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                        <img
                          src={resolveProductImage(b.image)}
                          alt={lb?.title || b.title}
                          className="h-32 w-full shrink-0 rounded-lg border border-slate-200 bg-slate-50 object-cover sm:h-20 sm:w-32"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                              {tx(locale, 'Order', 'வரிசை')} #{b.order ?? 1}
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                b.active !== false
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {b.active !== false ? tx(locale, 'Visible', 'தெரியும்') : tx(locale, 'Hidden', 'மறைக்கப்பட்டது')}
                            </span>
                          </div>
                          <h3 className="mt-1.5 truncate font-display text-sm font-bold text-slate-900">{lb?.title || b.title}</h3>
                          <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">{lb?.subtitle || b.subtitle}</p>
                          <p className="mt-1 truncate text-[11px] font-medium text-slate-400">
                            {b.link || '/shop'} · {lb?.ctaLabel || b.ctaLabel || t('shopNow', locale)}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center justify-end gap-1 border-t border-slate-100 pt-2 sm:border-t-0 sm:pt-0">
                        <button
                          type="button"
                          disabled={togglingBannerId === id}
                          onClick={() => toggleBannerActive(b)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 disabled:opacity-50"
                          title={b.active !== false ? tx(locale, 'Hide banner', 'பேனரை மறை') : tx(locale, 'Show banner', 'பேனரைக் காட்டு')}
                        >
                          {b.active !== false ? <EyeIcon className="h-4 w-4 text-emerald-600" /> : <EyeOffIcon className="h-4 w-4" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => startEditHero(b)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-emerald-700"
                          title={tx(locale, 'Edit banner', 'பேனரைத் திருத்து')}
                        >
                          <Edit3Icon className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteBanner(b)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                          title={tx(locale, 'Delete banner', 'பேனரை நீக்கு')}
                        >
                          <Trash2Icon className="h-4 w-4" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: SPOTLIGHT OFFER CARDS (THE 3-CARD SECTION ABOVE CUSTOMER JOURNEY) */}
      {activeTab === 'spotlight' && (
        <div className="space-y-6">
          <form onSubmit={handleSpotlightSubmit} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  {editingSpotlight
                    ? tx(locale, 'Edit Spotlight Offer Banner', 'சிறப்பு சலுகை பேனரைத் திருத்து')
                    : tx(locale, 'Add Spotlight Offer Banner', 'புதிய சிறப்பு சலுகை பேனர் சேர்')}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {tx(
                    locale,
                    'Manage the category spotlight banner cards displayed above the Customer Ordering Journey on the homepage.',
                    'முகப்பு பக்கத்தில் "வாடிக்கையாளர் ஆர்டர் செயல்முறை" பகுதிக்கு மேலே தோன்றும் சிறப்பு சலுகை பேனர் அட்டைகளை இங்கே தனியாக சேர்க்கலாம் & நிர்வகிக்கலாம்.'
                  )}
                </p>
              </div>
              {editingSpotlight && (
                <button
                  type="button"
                  onClick={resetSpotlight}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                >
                  + {tx(locale, 'Switch to New Card', 'புதிய அட்டை சேர்')}
                </button>
              )}
            </div>

            <div className="mt-5 grid items-start gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="space-y-4">
                <FormField label={tx(locale, 'Card headline', 'அட்டை தலைப்பு')} id="spot-title" required>
                  <input
                    ref={spotlightTitleRef}
                    id="spot-title"
                    required
                    value={spotTitle}
                    onChange={(e) => setSpotTitle(e.target.value)}
                    className="input"
                    placeholder={tx(locale, 'e.g. Heritage Rice & Pulses', 'எ.கா. பாரம்பரிய அரிசி & பருப்பு')}
                  />
                </FormField>

                <FormField label={tx(locale, 'Tamil card headline', 'தமிழ் அட்டை தலைப்பு')} id="spot-title-ta">
                  <input
                    id="spot-title-ta"
                    value={spotTitleTa}
                    onChange={(e) => setSpotTitleTa(e.target.value)}
                    className="input"
                    lang="ta"
                    placeholder="தமிழ் அட்டை தலைப்பு"
                  />
                </FormField>

                <FormField label={tx(locale, 'Card subtitle', 'சிறு விளக்கம்')} id="spot-sub">
                  <input
                    id="spot-sub"
                    value={spotSubtitle}
                    onChange={(e) => setSpotSubtitle(e.target.value)}
                    className="input"
                    placeholder={tx(locale, 'e.g. Seeraga Samba, Karuppu Kavuni & Urad Dal', 'எ.கா. சீரக சம்பா, கருப்பு கவுனி & உளுந்து')}
                  />
                </FormField>

                <FormField label={tx(locale, 'Tamil card subtitle', 'தமிழ் சிறு விளக்கம்')} id="spot-sub-ta">
                  <input
                    id="spot-sub-ta"
                    value={spotSubtitleTa}
                    onChange={(e) => setSpotSubtitleTa(e.target.value)}
                    className="input"
                    lang="ta"
                    placeholder="தமிழ் சிறு விளக்கம்"
                  />
                </FormField>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField label={tx(locale, 'Button label', 'பொத்தான் உரை')} id="spot-cta">
                    <input
                      id="spot-cta"
                      value={spotCta}
                      onChange={(e) => setSpotCta(e.target.value)}
                      className="input"
                      placeholder={t('shopNow', locale)}
                    />
                  </FormField>
                  <FormField label={tx(locale, 'Target link', 'இலக்கு இணைப்பு')} id="spot-link">
                    <input
                      id="spot-link"
                      value={spotLink}
                      onChange={(e) => setSpotLink(e.target.value)}
                      className="input"
                      placeholder="/shop?category=rice-pulses-poha"
                    />
                  </FormField>
                </div>

                <FormField label={tx(locale, 'Tamil button label', 'தமிழ் பொத்தான் உரை')} id="spot-cta-ta">
                  <input
                    id="spot-cta-ta"
                    value={spotCtaTa}
                    onChange={(e) => setSpotCtaTa(e.target.value)}
                    className="input"
                    lang="ta"
                    placeholder="தமிழ் பொத்தான் உரை"
                  />
                </FormField>

                <FormField label={tx(locale, 'Quick destination', 'விரைவு இலக்கு')} id="spot-preset-link">
                  <select
                    id="spot-preset-link"
                    value={presetDestinations.has(spotLink) ? spotLink : ''}
                    onChange={(e) => {
                      if (e.target.value) setSpotLink(e.target.value);
                    }}
                    className="input"
                  >
                    <option value="">{tx(locale, 'Choose category or page...', 'வகை அல்லது பக்கத்தைத் தேர்ந்தெடுக்கவும்...')}</option>
                    <option value="/shop">{t('allProducts', locale)} (/shop)</option>
                    {categories.map((c) => (
                      <option key={c.slug} value={`/shop?category=${c.slug}`}>
                        {tx(locale, 'Category', 'வகை')}: {localizeCategoryName(c.slug || c.id || c.name, locale, c.name)}
                      </option>
                    ))}
                  </select>
                </FormField>

                <div>
                  <p className="mb-1.5 text-xs font-semibold text-slate-700">
                    {tx(locale, 'Card color theme', 'அட்டை நிற தீம்')}
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {SPOTLIGHT_THEMES.map((themeItem) => (
                      <button
                        key={themeItem.id}
                        type="button"
                        onClick={() => setSpotTheme(themeItem.id)}
                        className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                          spotTheme === themeItem.id
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-600/20'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-400'
                        }`}
                      >
                        <span className={`h-4 w-4 shrink-0 rounded-full ${themeItem.swatchClass}`} />
                        <span className="truncate">{locale === 'ta' ? themeItem.labelTa : themeItem.labelEn}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-end">
                  <FormField label={tx(locale, 'Display order', 'காட்சி வரிசை')} id="spot-order">
                    <input
                      id="spot-order"
                      type="number"
                      min={1}
                      value={spotOrder}
                      onChange={(e) => setSpotOrder(Number(e.target.value))}
                      className="input"
                    />
                  </FormField>

                  <label className="flex h-11 cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-medium text-slate-700 hover:border-emerald-500">
                    <input
                      type="checkbox"
                      checked={spotActive}
                      onChange={(e) => setSpotActive(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    {tx(locale, 'Visible on homepage', 'முகப்பில் காண்பி')}
                  </label>
                </div>
              </div>

              <div className="space-y-4">
                <FormField label={tx(locale, 'Card image / icon (upload or path)', 'அட்டை படம் / ஐகான் (பதிவேற்று அல்லது இணைப்பு)')} id="spot-img">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <input
                      id="spot-img"
                      value={spotImage}
                      onChange={(e) => setSpotImage(e.target.value)}
                      className="input min-w-0 flex-1"
                      placeholder="/images/categories/cat-rice.svg"
                    />
                    <label className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 text-xs font-semibold text-slate-700 hover:border-emerald-500 hover:text-emerald-700">
                      <UploadIcon className="h-4 w-4" />
                      {uploadingSpot ? tx(locale, 'Uploading...', 'பதிவேற்றுகிறது...') : tx(locale, 'Upload', 'பதிவேற்று')}
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        className="hidden"
                        onChange={(e) => handleImageUpload(e, 'spotlight')}
                        disabled={uploadingSpot}
                      />
                    </label>
                  </div>
                </FormField>

                <div>
                  <p className="mb-1.5 text-xs font-medium text-slate-500">
                    {tx(locale, 'Quick category icon presets', 'விரைவு வகை படத் தேர்வுகள்')}
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {[
                      { path: '/images/categories/cat-rice.svg', en: 'Rice', ta: 'அரிசி' },
                      { path: '/images/categories/cat-spices.svg', en: 'Spices', ta: 'மசாலா' },
                      { path: '/images/categories/cat-feed.svg', en: 'Feed', ta: 'தீவனம்' },
                      { path: '/images/categories/cat-grains.svg', en: 'Millets', ta: 'தானியம்' },
                      { path: '/images/categories/cat-flours.svg', en: 'Flours', ta: 'மாவு' },
                      { path: '/images/categories/cat-household.svg', en: 'Household', ta: 'வீட்டு' }
                    ].map((preset) => (
                      <button
                        key={preset.path}
                        type="button"
                        onClick={() => setSpotImage(preset.path)}
                        className={`flex h-9 items-center justify-center gap-1.5 rounded-lg border px-2 text-xs font-medium transition-colors ${
                          spotImage === preset.path
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                            : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-500'
                        }`}
                      >
                        <img src={preset.path} alt="" className="h-5 w-5 object-contain" />
                        <span>{locale === 'ta' ? preset.ta : preset.en}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live Spotlight Card Preview matching Home.tsx */}
                <div>
                  <p className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <ImageIcon className="h-3.5 w-3.5" /> {tx(locale, 'Live Card Preview', 'நேரடி அட்டை முன்னோட்டம்')}
                  </p>
                  <div
                    className={`flex items-center justify-between gap-3 overflow-hidden rounded-2xl p-5 shadow-soft ${spotlightPreviewStyle.cardClass}`}
                  >
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-base font-extrabold leading-snug sm:text-lg">
                        {spotTitle || tx(locale, 'Spotlight headline preview', 'சிறப்பு அட்டை தலைப்பு')}
                      </h3>
                      <p className={`mt-1 text-xs ${spotlightPreviewStyle.subtitleClass}`}>
                        {spotSubtitle || tx(locale, 'Short category or offer highlight text', 'வகை அல்லது சலுகை பற்றிய சிறு விளக்கம்')}
                      </p>
                      <span
                        className={`mt-3.5 inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-bold ${spotlightPreviewStyle.ctaClass}`}
                      >
                        {spotCta || t('shopNow', locale)} <ArrowRightIcon className="h-3 w-3" />
                      </span>
                    </div>
                    <img
                      src={resolveProductImage(spotImage || DEFAULT_SPOTLIGHT_IMAGE)}
                      alt=""
                      className={`h-20 w-20 shrink-0 rounded-xl sm:h-24 sm:w-24 ${
                        (spotImage || DEFAULT_SPOTLIGHT_IMAGE).toLowerCase().endsWith('.svg') ? 'object-contain' : 'object-cover'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
              {editingSpotlight && (
                <button
                  type="button"
                  onClick={resetSpotlight}
                  className="h-10 rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {tx(locale, 'Cancel', 'ரத்து செய்')}
                </button>
              )}
              <button
                type="submit"
                disabled={savingSpot}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-emerald-600 px-5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                <PlusIcon className="h-4 w-4" />
                {savingSpot
                  ? tx(locale, 'Saving...', 'சேமிக்கப்படுகிறது...')
                  : editingSpotlight
                    ? tx(locale, 'Update Spotlight Card', 'சிறப்பு அட்டையைப் புதுப்பி')
                    : tx(locale, 'Add Spotlight Card', 'சிறப்பு அட்டை சேர்')}
              </button>
            </div>
          </form>

          {/* Existing Spotlight Banners List */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                {tx(locale, 'Configured Spotlight Offer Banners', 'அமைக்கப்பட்ட சிறப்பு சலுகை பேனர்கள்')} ({spotlightBanners.length})
              </h2>
              {spotlightBanners.length === 0 && (
                <button
                  type="button"
                  disabled={seedingSpotlight}
                  onClick={handleLoadDefaultSpotlight}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 disabled:opacity-60"
                >
                  <SparklesIcon className="h-3.5 w-3.5" />
                  {seedingSpotlight
                    ? tx(locale, 'Loading defaults...', 'சேர்க்கப்படுகிறது...')
                    : tx(locale, 'Load Default 3 Spotlight Cards', 'இயல்புநிலை 3 சிறப்பு அட்டைகளை ஏற்று')}
                </button>
              )}
            </div>

            {spotlightBanners.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 shadow-sm">
                {tx(
                  locale,
                  'No custom spotlight banners saved in database yet (storefront currently shows the 3 default cards). Add your own above or load the 3 default cards to edit them.',
                  'தரவுத்தளத்தில் இன்னும் தனிப்பட்ட சிறப்பு பேனர்கள் சேமிக்கப்படவில்லை (தற்போது 3 இயல்புநிலை அட்டைகள் காட்டப்படுகின்றன). மேலே புதிதாகச் சேர்க்கவும் அல்லது இயல்புநிலை 3 அட்டைகளை ஏற்றி திருத்தவும்.'
                )}
              </div>
            ) : (
              <div className="grid gap-4 xl:grid-cols-2">
                {spotlightBanners.map((b) => {
                  const id = b._id || b.id;
                  const isEditing = editingSpotlight && (editingSpotlight._id || editingSpotlight.id) === id;
                  const lb = localizeBanner(b, locale);
                  const themeStyle = getSpotlightThemeStyle(b.theme);
                  return (
                    <article
                      key={id}
                      className={`flex flex-col justify-between gap-4 rounded-xl border bg-white p-4 shadow-sm sm:flex-row sm:items-center ${
                        isEditing ? 'border-emerald-500 ring-2 ring-emerald-500/15' : 'border-slate-200'
                      }`}
                    >
                      <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                        <div className={`flex h-24 w-full shrink-0 items-center justify-center rounded-xl p-2 sm:h-20 sm:w-24 ${themeStyle.cardClass}`}>
                          <img
                            src={resolveProductImage(b.image)}
                            alt={lb?.title || b.title}
                            className={`h-14 w-14 rounded-lg ${
                              (b.image || '').toLowerCase().endsWith('.svg') ? 'object-contain' : 'object-cover'
                            }`}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                              {tx(locale, 'Order', 'வரிசை')} #{b.order ?? 1}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                              <span className={`h-2.5 w-2.5 rounded-full ${themeStyle.swatchClass}`} />
                              {locale === 'ta' ? themeStyle.labelTa : themeStyle.labelEn}
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                b.active !== false
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {b.active !== false ? tx(locale, 'Visible', 'தெரியும்') : tx(locale, 'Hidden', 'மறைக்கப்பட்டது')}
                            </span>
                          </div>
                          <h3 className="mt-1.5 truncate font-display text-sm font-bold text-slate-900">{lb?.title || b.title}</h3>
                          <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">{lb?.subtitle || b.subtitle}</p>
                          <p className="mt-1 truncate text-[11px] font-medium text-slate-400">
                            {b.link || '/shop'} · {lb?.ctaLabel || b.ctaLabel || t('shopNow', locale)}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center justify-end gap-1 border-t border-slate-100 pt-2 sm:border-t-0 sm:pt-0">
                        <button
                          type="button"
                          disabled={togglingBannerId === id}
                          onClick={() => toggleBannerActive(b)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 disabled:opacity-50"
                          title={b.active !== false ? tx(locale, 'Hide banner', 'பேனரை மறை') : tx(locale, 'Show banner', 'பேனரைக் காட்டு')}
                        >
                          {b.active !== false ? <EyeIcon className="h-4 w-4 text-emerald-600" /> : <EyeOffIcon className="h-4 w-4" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => startEditSpotlight(b)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-emerald-700"
                          title={tx(locale, 'Edit spotlight banner', 'சிறப்பு பேனரைத் திருத்து')}
                        >
                          <Edit3Icon className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteBanner(b)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                          title={tx(locale, 'Delete spotlight banner', 'சிறப்பு பேனரை நீக்கு')}
                        >
                          <Trash2Icon className="h-4 w-4" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 3: FEATURED HOMEPAGE PRODUCTS */}
      {activeTab === 'featured' && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">
                {tx(locale, 'Featured Homepage Products', 'முகப்பு சிறப்புப் பொருட்கள்')} ({featuredCount}{' '}
                {tx(locale, 'selected', 'தேர்வு')})
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {tx(
                  locale,
                  'Choose which published products appear in the Featured Products section on the storefront homepage.',
                  'கடை முகப்பு பக்கத்தின் சிறப்புப் பொருட்கள் பிரிவில் எந்தெந்த பொருட்கள் தோன்ற வேண்டும் என்பதைத் தேர்ந்தெடுக்கவும்.'
                )}
              </p>
            </div>

            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <div className="grid grid-cols-2 rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold sm:inline-flex">
                <button
                  type="button"
                  onClick={() => setFeaturedFilter('all')}
                  className={`rounded-md px-2.5 py-1.5 transition-colors sm:py-1 ${
                    featuredFilter === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tx(locale, 'All', 'அனைத்தும்')} ({publishedProducts.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFeaturedFilter('featured')}
                  className={`rounded-md px-2.5 py-1.5 transition-colors sm:py-1 ${
                    featuredFilter === 'featured' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tx(locale, 'Featured', 'சிறப்பு')} ({featuredCount})
                </button>
              </div>
              <div className="relative w-full sm:w-44">
                <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={prodQuery}
                  onChange={(e) => setProdQuery(e.target.value)}
                  placeholder={tx(locale, 'Filter products...', 'பொருட்களை வடிகட்டு...')}
                  className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-3 text-xs text-slate-800 outline-none focus:border-emerald-500"
                />
              </div>
              <select
                value={prodCat}
                onChange={(e) => setProdCat(e.target.value)}
                aria-label={tx(locale, 'Filter featured products by category', 'வகை வாரியாக சிறப்புப் பொருட்களை வடிகட்டு')}
                className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-700 outline-none focus:border-emerald-500 sm:w-auto"
              >
                <option value="all">{t('allCategories', locale)}</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {localizeCategoryName(c.slug || c.id || c.name, locale, c.name)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((p) => {
              const catObj = categories.find((c) => c.slug === p.category);
              return (
                <div
                  key={p.id}
                  className={`flex items-center justify-between gap-3 rounded-xl border p-3 transition-colors ${
                    p.featured ? 'border-emerald-200 bg-emerald-50/40' : 'border-slate-200 bg-slate-50/50'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <img
                      src={p.image}
                      alt=""
                      className="h-10 w-10 shrink-0 rounded-lg border border-slate-200 bg-white object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-900">{localizeProductName(p.id, p.name, locale)}</p>
                      <p className="truncate text-[10px] text-slate-500">
                        {localizeCategoryName(catObj?.slug || p.category, locale, catObj?.name || p.category)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={togglingProductId === p.id}
                    onClick={() => toggleFeaturedProduct(p.id, !p.featured)}
                    className={`inline-flex h-8 shrink-0 items-center gap-1 rounded-full px-3 text-xs font-semibold transition-colors disabled:opacity-50 ${
                      p.featured
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-500 hover:text-emerald-700'
                    }`}
                  >
                    <StarIcon className="h-3 w-3" />
                    {p.featured ? tx(locale, 'Featured', 'சிறப்பு') : tx(locale, 'Feature', 'சிறப்பி')}
                  </button>
                </div>
              );
            })}
            {filteredProducts.length === 0 && (
              <p className="col-span-full py-6 text-center text-xs text-slate-500">
                {tx(locale, 'No published products match your filter.', 'உங்கள் வடிப்புக்கு பொருந்தும் வெளியிடப்பட்ட பொருட்கள் இல்லை.')}
              </p>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
