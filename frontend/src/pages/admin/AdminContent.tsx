import React, { useMemo, useState } from 'react';
import {
  Edit3Icon,
  EyeIcon,
  EyeOffIcon,
  ImageIcon,
  PlusIcon,
  SearchIcon,
  StarIcon,
  Trash2Icon,
  UploadIcon
} from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../../contexts/StoreContext';
import { FormField } from '../../components/FormField';
import { resolveProductImage, uploadProductImage } from '../../lib/api';
import { useSeo } from '../../utils/seo';
import type { HomeBanner } from '../../types/store';

const DEFAULT_BANNER_IMAGE = '/images/kavery-hero.jpg';

export function AdminContent() {
  useSeo('Content & Banners — Admin');
  const {
    adminBanners,
    addBanner,
    updateBanner,
    deleteBanner,
    adminProducts,
    categories,
    updateProductInventory
  } = useStore();

  const [editing, setEditing] = useState<HomeBanner | null>(null);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [badge, setBadge] = useState('');
  const [image, setImage] = useState(DEFAULT_BANNER_IMAGE);
  const [link, setLink] = useState('/shop');
  const [ctaLabel, setCtaLabel] = useState('Shop Now');
  const [order, setOrder] = useState(1);
  const [active, setActive] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [prodQuery, setProdQuery] = useState('');
  const [prodCat, setProdCat] = useState('all');

  const reset = () => {
    setEditing(null);
    setTitle('');
    setSubtitle('');
    setBadge('');
    setImage(DEFAULT_BANNER_IMAGE);
    setLink('/shop');
    setCtaLabel('Shop Now');
    setOrder(adminBanners.length + 1);
    setActive(true);
  };

  const startEdit = (b: HomeBanner) => {
    setEditing(b);
    setTitle(b.title);
    setSubtitle(b.subtitle || '');
    setBadge(b.badge || '');
    setImage(b.image || DEFAULT_BANNER_IMAGE);
    setLink(b.link || '/shop');
    setCtaLabel(b.ctaLabel || 'Shop Now');
    setOrder(b.order || 1);
    setActive(b.active !== false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadProductImage(file);
      setImage(res.image);
      toast.success('Banner image uploaded');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Image upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error('Banner headline is required');
      return;
    }
    setSaving(true);
    try {
      const payload = {
        title: title.trim(),
        subtitle: subtitle.trim(),
        badge: badge.trim(),
        image: image.trim() || DEFAULT_BANNER_IMAGE,
        link: link.trim() || '/shop',
        ctaLabel: ctaLabel.trim() || 'Shop Now',
        order: Number(order) || 1,
        active
      };
      if (editing) {
        await updateBanner(editing._id || editing.id, payload);
        toast.success('Homepage banner updated');
      } else {
        await addBanner(payload);
        toast.success('Homepage banner added');
      }
      reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not save banner');
    } finally {
      setSaving(false);
    }
  };

  const toggleBannerActive = async (b: HomeBanner) => {
    try {
      await updateBanner(b._id || b.id, { active: b.active === false });
      toast.success(b.active === false ? 'Banner is now visible on homepage' : 'Banner hidden from homepage');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not update banner visibility');
    }
  };

  const handleDeleteBanner = async (b: HomeBanner) => {
    if (!window.confirm(`Delete banner "${b.title}"?`)) return;
    try {
      await deleteBanner(b._id || b.id);
      if (editing && (editing._id || editing.id) === (b._id || b.id)) reset();
      toast.success('Banner deleted');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not delete banner');
    }
  };

  const toggleFeaturedProduct = async (productId: string, nextFeatured: boolean) => {
    try {
      await updateProductInventory(productId, { featured: nextFeatured });
      toast.success(nextFeatured ? 'Marked as featured on homepage' : 'Removed from homepage featured');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not update product');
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
        if (prodCat !== 'all' && p.category !== prodCat) return false;
        if (prodQuery.trim() && !p.name.toLowerCase().includes(prodQuery.trim().toLowerCase())) return false;
        return true;
      }),
    [publishedProducts, prodCat, prodQuery]
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">Content &amp; Banners</h1>
          <p className="text-xs text-slate-500">
            dashboard / <span className="font-semibold text-emerald-700">content &amp; featured</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold">
            {adminBanners.filter((b) => b.active !== false).length} Active Banners
          </span>
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold">
            {featuredCount} Featured Products
          </span>
        </div>
      </div>

      {/* Add / Edit Homepage Banner Card (Clean 2-Column Aligned Layout) */}
      <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              {editing ? 'Edit Homepage Banner' : 'Add Homepage Banner'}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Configure the headline, call-to-action link, image and visibility shown on the storefront homepage.
            </p>
          </div>
          {editing && (
            <button
              type="button"
              onClick={reset}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            >
              + Switch to New Banner
            </button>
          )}
        </div>

        <div className="mt-5 grid items-start gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left Column: Text & Destination Fields */}
          <div className="space-y-4">
            <FormField label="Banner headline" id="ban-title" required>
              <input
                id="ban-title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input"
                placeholder="e.g. Fresh Grains, Millets & Everyday Groceries"
              />
            </FormField>

            <FormField label="Subtitle" id="ban-sub">
              <textarea
                id="ban-sub"
                rows={2}
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="input"
                placeholder="Short description displayed below the headline"
              />
            </FormField>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Badge text" id="ban-badge">
                <input
                  id="ban-badge"
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  className="input"
                  placeholder="Kavery Stores"
                />
              </FormField>
              <FormField label="Button label" id="ban-cta">
                <input
                  id="ban-cta"
                  value={ctaLabel}
                  onChange={(e) => setCtaLabel(e.target.value)}
                  className="input"
                  placeholder="Shop Now"
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Target link" id="ban-link">
                <input
                  id="ban-link"
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                  className="input"
                  placeholder="/shop"
                />
              </FormField>
              <FormField label="Quick destination" id="ban-preset-link">
                <select
                  id="ban-preset-link"
                  value=""
                  onChange={(e) => {
                    if (e.target.value) setLink(e.target.value);
                  }}
                  className="input"
                >
                  <option value="">Choose storefront page...</option>
                  <option value="/shop">All Store Products (/shop)</option>
                  {categories.map((c) => (
                    <option key={c.slug} value={`/shop?category=${c.slug}`}>
                      Category: {c.name}
                    </option>
                  ))}
                </select>
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-end">
              <FormField label="Display order" id="ban-order">
                <input
                  id="ban-order"
                  type="number"
                  min={1}
                  value={order}
                  onChange={(e) => setOrder(Number(e.target.value))}
                  className="input"
                />
              </FormField>

              <label className="flex h-11 cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-medium text-slate-700 hover:border-emerald-500">
                <input
                  type="checkbox"
                  checked={active}
                  onChange={(e) => setActive(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                Visible on homepage
              </label>
            </div>
          </div>

          {/* Right Column: Image Upload, Quick Presets & Live Preview */}
          <div className="space-y-4">
            <FormField label="Banner image (upload or path)" id="ban-img">
              <div className="flex items-center gap-2">
                <input
                  id="ban-img"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="input flex-1"
                  placeholder="/images/kavery-hero.jpg"
                />
                <label className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 text-xs font-semibold text-slate-700 hover:border-emerald-500 hover:text-emerald-700">
                  <UploadIcon className="h-4 w-4" />
                  {uploading ? 'Uploading...' : 'Upload'}
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                </label>
              </div>
            </FormField>

            <div>
              <p className="mb-1.5 text-xs font-medium text-slate-500">Quick visual presets</p>
              <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-3">
                <button
                  type="button"
                  onClick={() => setImage('/images/kavery-hero.jpg')}
                  className={`h-9 rounded-lg border px-2 text-xs font-medium transition-colors ${
                    image === '/images/kavery-hero.jpg'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-500'
                  }`}
                >
                  Hero Visual
                </button>
                <button
                  type="button"
                  onClick={() => setImage('/images/categories/cat-rice.svg')}
                  className={`h-9 rounded-lg border px-2 text-xs font-medium transition-colors ${
                    image === '/images/categories/cat-rice.svg'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-500'
                  }`}
                >
                  Rice &amp; Pulses
                </button>
                <button
                  type="button"
                  onClick={() => setImage('/images/categories/cat-grains.svg')}
                  className={`h-9 rounded-lg border px-2 text-xs font-medium transition-colors ${
                    image === '/images/categories/cat-grains.svg'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-500'
                  }`}
                >
                  Grains &amp; Millets
                </button>
              </div>
            </div>

            {/* Live Hero-Style Preview */}
            <div>
              <p className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <ImageIcon className="h-3.5 w-3.5" /> Live Preview
              </p>
              <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-[#0F2417]">
                <img
                  src={resolveProductImage(image || DEFAULT_BANNER_IMAGE)}
                  alt="Banner preview"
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
                    {badge && (
                      <span className="inline-block rounded-full bg-white/95 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-800">
                        {badge}
                      </span>
                    )}
                    <p className="mt-2 line-clamp-2 font-serif text-base font-semibold leading-snug">
                      {title || 'Banner headline preview'}
                    </p>
                    <p className="mt-1 line-clamp-2 text-[11px] text-white/85">
                      {subtitle || 'Short description displayed below the headline'}
                    </p>
                    <span className="mt-3 inline-block rounded-md bg-emerald-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      {ctaLabel || 'Shop Now'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Footer Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
          {editing && (
            <button
              type="button"
              onClick={reset}
              className="h-10 rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={saving}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-emerald-600 px-5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
          >
            <PlusIcon className="h-4 w-4" />
            {saving ? 'Saving...' : editing ? 'Update Banner' : 'Add Banner'}
          </button>
        </div>
      </form>

      {/* Existing Homepage Banners Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-slate-900">
            Configured Homepage Banners ({adminBanners.length})
          </h2>
        </div>

        {adminBanners.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 shadow-sm">
            No homepage banners configured yet. Use the form above to add your first banner.
          </div>
        ) : (
          <div className="grid gap-4 xl:grid-cols-2">
            {adminBanners.map((b) => {
              const isEditing = editing && (editing._id || editing.id) === (b._id || b.id);
              return (
                <article
                  key={b.id}
                  className={`flex flex-col justify-between gap-4 rounded-xl border bg-white p-4 shadow-sm sm:flex-row sm:items-center ${
                    isEditing ? 'border-emerald-500 ring-2 ring-emerald-500/15' : 'border-slate-200'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <img
                      src={resolveProductImage(b.image)}
                      alt={b.title}
                      className="h-20 w-32 shrink-0 rounded-lg border border-slate-200 bg-slate-50 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                          Order #{b.order ?? 1}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            b.active !== false
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {b.active !== false ? 'Visible' : 'Hidden'}
                        </span>
                      </div>
                      <h3 className="mt-1.5 truncate font-display text-sm font-bold text-slate-900">{b.title}</h3>
                      <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">{b.subtitle}</p>
                      <p className="mt-1 truncate text-[11px] font-medium text-slate-400">
                        {b.link || '/shop'} · {b.ctaLabel || 'Shop Now'}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-end gap-1 border-t border-slate-100 pt-2 sm:border-t-0 sm:pt-0">
                    <button
                      type="button"
                      onClick={() => toggleBannerActive(b)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                      title={b.active !== false ? 'Hide banner' : 'Show banner'}
                    >
                      {b.active !== false ? <EyeIcon className="h-4 w-4 text-emerald-600" /> : <EyeOffIcon className="h-4 w-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => startEdit(b)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-emerald-700"
                      title="Edit banner"
                    >
                      <Edit3Icon className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteBanner(b)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                      title="Delete banner"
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

      {/* Featured Products Picker */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              Featured Homepage Products ({featuredCount} selected)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Choose which published products appear in the Featured Products section on the storefront homepage.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={prodQuery}
                onChange={(e) => setProdQuery(e.target.value)}
                placeholder="Filter products..."
                className="h-9 rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-3 text-xs text-slate-800 outline-none focus:border-emerald-500"
              />
            </div>
            <select
              value={prodCat}
              onChange={(e) => setProdCat(e.target.value)}
              aria-label="Filter featured products by category"
              className="h-9 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-700 outline-none focus:border-emerald-500"
            >
              <option value="all">All categories</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((p) => (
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
                  className="h-10 w-10 shrink-0 rounded-lg border border-slate-200 bg-white object-contain p-1"
                />
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-slate-900">{p.name}</p>
                  <p className="truncate text-[10px] text-slate-500">
                    {categories.find((c) => c.slug === p.category)?.name || p.category}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => toggleFeaturedProduct(p.id, !p.featured)}
                className={`inline-flex h-8 shrink-0 items-center gap-1 rounded-full px-3 text-xs font-semibold transition-colors ${
                  p.featured
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-500 hover:text-emerald-700'
                }`}
              >
                <StarIcon className="h-3 w-3" />
                {p.featured ? 'Featured' : 'Feature'}
              </button>
            </div>
          ))}
          {filteredProducts.length === 0 && (
            <p className="col-span-full py-6 text-center text-xs text-slate-500">
              No published products match your filter.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
