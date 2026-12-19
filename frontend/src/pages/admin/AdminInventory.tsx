import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SaveIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../../contexts/StoreContext';
import { formatPrice } from '../../utils/format';
import { useSeo } from '../../utils/seo';
import { localizeProductName, localizeVariantLabel, tx } from '../../utils/localization';
import type { PackVariant, Product } from '../../types/store';

export function AdminInventory() {
  const { adminProducts, updateProductInventory, locale } = useStore();
  useSeo(tx(locale, 'Inventory Controls — Admin', 'இருப்பு கட்டுப்பாடு — நிர்வாகம்'));
  const [searchParams, setSearchParams] = useSearchParams();
  const stockFilter = searchParams.get('filter') || 'all';
  const [drafts, setDrafts] = useState<Record<string, { variants: PackVariant[]; published: boolean }>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  const visibleProducts = adminProducts.filter((p) => {
    const totalStock = p.variants.reduce((sum, v) => sum + (v.price > 0 ? v.stock : 0), 0);
    if (stockFilter === 'in') return p.published && totalStock > 0 && p.price > 0;
    if (stockFilter === 'out') return !p.published || totalStock === 0 || p.price <= 0;
    if (stockFilter === 'hidden') return !p.published;
    return true;
  });

  const getDraft = (p: Product) => drafts[p.id] ?? { variants: p.variants, published: p.published };

  const updateStock = (p: Product, variantLabel: string, stock: number) => {
    const current = getDraft(p);
    setDrafts((prev) => ({
      ...prev,
      [p.id]: {
        ...current,
        variants: current.variants.map((v) => (v.label === variantLabel ? { ...v, stock: Math.max(0, stock) } : v))
      }
    }));
  };

  const togglePublished = (p: Product, next: boolean) => {
    const current = getDraft(p);
    setDrafts((prev) => ({
      ...prev,
      [p.id]: { ...current, published: next }
    }));
  };

  const saveProductInventory = async (p: Product) => {
    const draft = getDraft(p);
    setSavingId(p.id);
    try {
      await updateProductInventory(p.id, {
        variants: draft.variants,
        published: draft.published
      });
      const displayName = localizeProductName(p.id, p.name, locale);
      toast.success(
        tx(locale, `Saved stock & availability for ${displayName}`, `${displayName} இருப்பு & நிலை சேமிக்கப்பட்டது`)
      );
      setDrafts((prev) => {
        const copy = { ...prev };
        delete copy[p.id];
        return copy;
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : tx(locale, 'Could not update inventory', 'இருப்பைப் புதுப்பிக்க முடியவில்லை'));
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
          {tx(locale, 'Inventory Controls', 'இருப்பு கட்டுப்பாடு')} ({visibleProducts.length})
        </h1>
        <p className="text-xs text-slate-500">
          {tx(locale, 'dashboard', 'முகப்பு')} /{' '}
          <span className="font-semibold text-emerald-700">{tx(locale, 'inventory controls', 'இருப்பு கட்டுப்பாடு')}</span>
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          ['all', tx(locale, 'All products', 'அனைத்து பொருட்கள்')],
          ['in', tx(locale, 'In stock', 'இருப்பில் உள்ளவை')],
          ['out', tx(locale, 'Out of stock / hidden', 'இருப்பில் இல்லை / மறைக்கப்பட்டது')],
          ['hidden', tx(locale, 'Hidden', 'மறைக்கப்பட்டது')]
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => {
              const next = new URLSearchParams(searchParams);
              if (value === 'all') next.delete('filter');
              else next.set('filter', value);
              setSearchParams(next);
            }}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
              stockFilter === value
                ? 'border-emerald-600 bg-emerald-600 text-white'
                : 'border-line bg-surface text-ink hover:border-emerald-500'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {visibleProducts.length === 0 && (
          <div className="rounded-2xl border border-line bg-surface p-8 text-center text-sm text-muted">
            {tx(locale, 'No products match this inventory filter.', 'இந்த இருப்பு வடிப்புக்கு பொருந்தும் பொருட்கள் இல்லை.')}
          </div>
        )}
        {visibleProducts.map((p) => {
          const draft = getDraft(p);
          const totalStock = draft.variants.reduce((sum, v) => sum + (v.price > 0 ? v.stock : 0), 0);
          const hasPositivePrice = draft.variants.some((v) => v.price > 0);
          const isDirty = Boolean(drafts[p.id]);
          const displayName = localizeProductName(p.id, p.name, locale);

          return (
            <div key={p.id} className="rounded-2xl border border-line bg-surface p-4 shadow-soft">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
                <div className="flex items-center gap-3">
                  <img src={p.image} alt="" className="h-10 w-10 rounded-lg border border-line bg-canvas object-cover" />
                  <div>
                    <h2 className="font-display text-sm font-bold text-ink">{displayName}</h2>
                    <p className="text-xs text-muted">
                      {!hasPositivePrice
                        ? tx(locale, 'Priced ₹0.00 (cannot auto-publish)', 'விலை ₹0.00 (தானாக வெளியிட முடியாது)')
                        : totalStock === 0
                          ? tx(locale, 'Out of stock (0 available)', 'இருப்பில் இல்லை (0 கிடைக்கிறது)')
                          : tx(locale, `${totalStock} units across pack sizes`, `பேக் அளவுகளில் ${totalStock} அலகுகள்`)}
                    </p>
                  </div>
                </div>

                <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-end">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold">
                    <input
                      type="checkbox"
                      checked={draft.published && hasPositivePrice}
                      disabled={!hasPositivePrice}
                      onChange={(e) => togglePublished(p, e.target.checked)}
                      className="h-4 w-4 rounded text-brand"
                    />
                    {draft.published && hasPositivePrice ? tx(locale, 'Published', 'வெளியிடப்பட்டது') : tx(locale, 'Hidden', 'மறைக்கப்பட்டது')}
                  </label>
                  <button
                    type="button"
                    disabled={!isDirty || savingId === p.id}
                    onClick={() => saveProductInventory(p)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-1.5 text-xs font-semibold text-white hover:bg-brand-strong disabled:bg-line disabled:text-muted"
                  >
                    <SaveIcon className="h-3.5 w-3.5" />
                    {savingId === p.id ? tx(locale, 'Saving...', 'சேமிக்கப்படுகிறது...') : tx(locale, 'Save', 'சேமி')}
                  </button>
                </div>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {draft.variants.map((v) => (
                  <div key={v.label} className="flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas px-3 py-2">
                    <div>
                      <p className="text-xs font-bold text-ink">{localizeVariantLabel(v.label, locale)}</p>
                      <p className="text-[11px] text-muted">{formatPrice(v.price)}</p>
                    </div>
                    <input
                      type="number"
                      min={0}
                      value={v.stock}
                      onChange={(e) => updateStock(p, v.label, Number(e.target.value))}
                      aria-label={tx(locale, `Stock for ${displayName} ${v.label}`, `${displayName} ${v.label} இருப்பு`)}
                      className="h-8 w-20 rounded-lg border border-line bg-surface px-2 text-right text-xs font-semibold outline-none focus:border-brand"
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
