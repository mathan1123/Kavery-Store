import { useState } from 'react';
import { SaveIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../../contexts/StoreContext';
import { formatPrice } from '../../utils/format';
import { useSeo } from '../../utils/seo';
import type { PackVariant, Product } from '../../types/store';

export function AdminInventory() {
  useSeo('Inventory Controls — Admin');
  const { adminProducts, updateProductInventory } = useStore();
  const [drafts, setDrafts] = useState<Record<string, { variants: PackVariant[]; published: boolean }>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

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
      toast.success(`Saved stock & availability for ${p.name}`);
      setDrafts((prev) => {
        const copy = { ...prev };
        delete copy[p.id];
        return copy;
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not update inventory');
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">Inventory Controls</h1>
        <p className="text-xs text-slate-500">dashboard / <span className="font-semibold text-emerald-700">inventory controls</span></p>
      </div>

      <div className="space-y-3">
        {adminProducts.map((p) => {
          const draft = getDraft(p);
          const totalStock = draft.variants.reduce((sum, v) => sum + (v.price > 0 ? v.stock : 0), 0);
          const hasPositivePrice = draft.variants.some((v) => v.price > 0);
          const isDirty = Boolean(drafts[p.id]);

          return (
            <div key={p.id} className="rounded-2xl border border-line bg-surface p-4 shadow-soft">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
                <div className="flex items-center gap-3">
                  <img src={p.image} alt="" className="h-10 w-10 rounded-lg border border-line bg-canvas object-contain p-1" />
                  <div>
                    <h2 className="font-display text-sm font-bold text-ink">{p.name}</h2>
                    <p className="text-xs text-muted">
                      {!hasPositivePrice
                        ? 'Priced ₹0.00 (cannot auto-publish)'
                        : totalStock === 0
                          ? 'Out of stock (0 available)'
                          : `${totalStock} units across pack sizes`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold">
                    <input
                      type="checkbox"
                      checked={draft.published && hasPositivePrice}
                      disabled={!hasPositivePrice}
                      onChange={(e) => togglePublished(p, e.target.checked)}
                      className="h-4 w-4 rounded text-brand"
                    />
                    {draft.published && hasPositivePrice ? 'Published' : 'Hidden'}
                  </label>
                  <button
                    type="button"
                    disabled={!isDirty || savingId === p.id}
                    onClick={() => saveProductInventory(p)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-1.5 text-xs font-semibold text-white hover:bg-brand-strong disabled:bg-line disabled:text-muted"
                  >
                    <SaveIcon className="h-3.5 w-3.5" />
                    {savingId === p.id ? 'Saving...' : 'Save'}
                  </button>
                </div>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {draft.variants.map((v) => (
                  <div key={v.label} className="flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas px-3 py-2">
                    <div>
                      <p className="text-xs font-bold text-ink">{v.label}</p>
                      <p className="text-[11px] text-muted">{formatPrice(v.price)}</p>
                    </div>
                    <input
                      type="number"
                      min={0}
                      value={v.stock}
                      onChange={(e) => updateStock(p, v.label, Number(e.target.value))}
                      aria-label={`Stock for ${p.name} ${v.label}`}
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
