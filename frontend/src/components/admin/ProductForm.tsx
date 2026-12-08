import React, { useState } from 'react';
import { PlusIcon, Trash2Icon, UploadIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../../contexts/StoreContext';
import { uploadProductImage, resolveProductImage } from '../../lib/api';
import { FormField } from '../FormField';
import type { PackVariant, Product, ProductInput } from '../../types/store';

const SUGGESTED_PACKS = ['50 g', '100 g', '250 g', '500 g', '1 kg', '2 kg', '5 kg', '1 Pack', '1 Piece', '500 ml', '1 L', '1 Roll'];

export function ProductForm({
  initial,
  onSave,
  onCancel,
  saving
}: {
  initial?: Product;
  onSave: (data: ProductInput) => Promise<void>;
  onCancel: () => void;
  saving: boolean;
}) {
  const { categories } = useStore();

  const [name, setName] = useState(initial?.name || '');
  const [category, setCategory] = useState(initial?.category || categories[0]?.slug || 'grains-millets-seeds');
  const [description, setDescription] = useState(initial?.description || '');
  const [unitNote, setUnitNote] = useState(initial?.unitNote || '');
  const [image, setImage] = useState(initial?.image || '/images/products/maize-makka-cholam.svg');
  const [published, setPublished] = useState(initial ? initial.published : true);
  const [featured, setFeatured] = useState(initial ? initial.featured : false);
  const [variants, setVariants] = useState<PackVariant[]>(
    initial?.variants?.length
      ? initial.variants
      : [
          { label: '500 g', price: 45, stock: 25 },
          { label: '1 kg', price: 85, stock: 30 }
        ]
  );
  const [uploading, setUploading] = useState(false);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadProductImage(file);
      setImage(res.image);
      toast.success('Product image uploaded');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const addVariant = (label = '') => {
    setVariants((prev) => [...prev, { label, price: 0, stock: 0 }]);
  };

  const updateVariant = (idx: number, patch: Partial<PackVariant>) => {
    setVariants((prev) => prev.map((v, i) => (i === idx ? { ...v, ...patch } : v)));
  };

  const removeVariant = (idx: number) => {
    if (variants.length <= 1) return;
    setVariants((prev) => prev.filter((_, i) => i !== idx));
  };

  const hasPositivePrice = variants.some((v) => Number(v.price) > 0);
  const totalStock = variants.reduce((sum, v) => sum + Math.max(0, Number(v.stock) || 0), 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error('Product name is required');
      return;
    }
    if (!hasPositivePrice && published) {
      toast.info('Items with ₹0.00 price cannot be published — saving as unpublished.');
    }
    await onSave({
      name: name.trim(),
      category,
      description: description.trim(),
      unitNote: unitNote.trim(),
      image: image.trim(),
      variants: variants.map((v) => ({
        label: v.label.trim(),
        price: Number(v.price) || 0,
        stock: Math.max(0, Math.floor(Number(v.stock) || 0))
      })),
      published: hasPositivePrice ? published : false,
      featured
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-line bg-surface p-6 shadow-soft">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Product name" id="prod-name">
          <input id="prod-name" required value={name} onChange={(e) => setName(e.target.value)} className="input" />
        </FormField>

        <FormField label="Category" id="prod-cat">
          <select
            id="prod-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input"
          >
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </FormField>

        <div className="sm:col-span-2">
          <FormField label="Description" id="prod-desc">
            <textarea
              id="prod-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="input h-auto py-2.5"
              placeholder="Short customer-friendly description..."
            />
          </FormField>
        </div>

        <FormField label="Quality / Unit note (optional)" id="prod-note">
          <input
            id="prod-note"
            value={unitNote}
            onChange={(e) => setUnitNote(e.target.value)}
            className="input"
            placeholder="e.g. Cleaned whole grain"
          />
        </FormField>

        <FormField label="Image URL or upload" id="prod-img">
          <div className="flex gap-2">
            <input
              id="prod-img"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="input flex-1"
            />
            <label className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-line bg-canvas px-3 text-xs font-semibold text-ink hover:border-brand">
              <UploadIcon className="h-4 w-4" />
              {uploading ? '...' : 'Upload'}
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </label>
          </div>
        </FormField>
      </div>

      {image && (
        <div className="flex items-center gap-4 rounded-xl border border-line bg-canvas p-3">
          <img src={resolveProductImage(image)} alt="" className="h-16 w-16 rounded-lg bg-surface object-contain p-1" />
          <p className="text-xs text-muted">Preview of product image shown in catalogue</p>
        </div>
      )}

      {/* Pack / Unit Variations */}
      <div className="border-t border-line pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-bold">Pack / unit variations, selling prices & stock</h2>
            <p className="text-xs text-muted">
              Assign pack sizes (e.g., 50 g, 100 g, 250 g, 500 g, 1 kg, 2 kg, 5 kg) only where applicable.
            </p>
          </div>
          <button
            type="button"
            onClick={() => addVariant('1 kg')}
            className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-3.5 py-1.5 text-xs font-semibold text-brand-strong hover:bg-brand/15"
          >
            <PlusIcon className="h-3.5 w-3.5" /> Add pack size
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {SUGGESTED_PACKS.map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                if (!variants.some((v) => v.label.toLowerCase() === label.toLowerCase())) {
                  addVariant(label);
                }
              }}
              className="rounded-full border border-line bg-canvas px-2.5 py-1 text-[11px] font-medium text-muted hover:border-brand hover:text-brand"
            >
              + {label}
            </button>
          ))}
        </div>

        <div className="mt-4 space-y-2.5">
          {variants.map((v, idx) => (
            <div key={idx} className="grid grid-cols-1 gap-2 rounded-xl border border-line bg-canvas p-3 sm:grid-cols-[1.2fr_1fr_1fr_auto] sm:items-center">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-muted">Pack / unit label</label>
                <input
                  required
                  value={v.label}
                  onChange={(e) => updateVariant(idx, { label: e.target.value })}
                  className="input h-9 text-sm"
                  placeholder="e.g. 500 g"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-muted">Selling price (₹)</label>
                <input
                  type="number"
                  min={0}
                  step="0.5"
                  required
                  value={v.price}
                  onChange={(e) => updateVariant(idx, { price: Number(e.target.value) })}
                  className="input h-9 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-muted">Stock qty</label>
                <input
                  type="number"
                  min={0}
                  required
                  value={v.stock}
                  onChange={(e) => updateVariant(idx, { stock: Number(e.target.value) })}
                  className="input h-9 text-sm"
                />
              </div>
              <button
                type="button"
                onClick={() => removeVariant(idx)}
                disabled={variants.length <= 1}
                aria-label="Remove pack size"
                className="flex h-9 w-9 items-center justify-center self-end rounded-lg text-muted hover:bg-rose-50 hover:text-danger disabled:opacity-30"
              >
                <Trash2Icon className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Availability & Featured flags */}
      <div className="flex flex-wrap gap-6 border-t border-line pt-5 text-sm">
        <label className="inline-flex cursor-pointer items-center gap-2 font-medium">
          <input
            type="checkbox"
            checked={published && hasPositivePrice}
            disabled={!hasPositivePrice}
            onChange={(e) => setPublished(e.target.checked)}
            className="h-4 w-4 rounded border-line text-brand focus:ring-brand"
          />
          Published for sale on storefront
          {!hasPositivePrice && <span className="text-xs text-amber-700">(₹0.00 items stay unpublished)</span>}
          {hasPositivePrice && totalStock === 0 && (
            <span className="text-xs text-muted">(0 stock will display as Out of stock)</span>
          )}
        </label>

        <label className="inline-flex cursor-pointer items-center gap-2 font-medium">
          <input
            type="checkbox"
            checked={featured}
            onChange={(e) => setFeatured(e.target.checked)}
            className="h-4 w-4 rounded border-line text-brand focus:ring-brand"
          />
          Feature on homepage
        </label>
      </div>

      <div className="flex flex-wrap gap-3 border-t border-line pt-5">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-strong disabled:opacity-60"
        >
          {saving ? 'Saving...' : initial ? 'Save product changes' : 'Create product'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink hover:bg-canvas"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
