import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Edit3Icon, PlusIcon, Trash2Icon, UploadIcon, XIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../../contexts/StoreContext';
import { FormField } from '../../components/FormField';
import { resolveProductImage, uploadProductImage } from '../../lib/api';
import { useSeo } from '../../utils/seo';
import type { Category } from '../../types/store';

export function AdminCategories() {
  useSeo('Categories — Admin');
  const { categories, addCategory, updateCategory, deleteCategory } = useStore();
  const [editing, setEditing] = useState<Category | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('/images/categories/cat-grains.svg');
  const [order, setOrder] = useState(1);
  const [active, setActive] = useState(true);
  const [featured, setFeatured] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const resetForm = () => {
    setEditing(null);
    setName('');
    setDescription('');
    setImage('/images/categories/cat-grains.svg');
    setOrder(categories.length + 1);
    setActive(true);
    setFeatured(true);
  };

  useEffect(() => {
    if (!formOpen) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !saving && !uploading) setFormOpen(false);
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [formOpen, saving, uploading]);

  const startEdit = (c: Category) => {
    setEditing(c);
    setName(c.name);
    setDescription(c.description || '');
    setImage(c.image || '');
    setOrder(c.order || 0);
    setActive(c.active !== false);
    setFeatured(c.featured !== false);
    setFormOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadProductImage(file);
      setImage(res.image);
      toast.success('Category image uploaded');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Image upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await updateCategory(editing._id || editing.id, { name, description, image, order, active, featured });
        toast.success(`Updated ${name}`);
      } else {
        await addCategory({ name, description, image, order, active, featured });
        toast.success(`Added ${name}`);
      }
      resetForm();
      setFormOpen(false);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not save category');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (c: Category) => {
    if (!window.confirm(`Delete category "${c.name}"?`)) return;
    try {
      await deleteCategory(c._id || c.id);
      toast.success(`Deleted ${c.name}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not delete category');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">Category Management</h1>
          <p className="text-xs text-slate-500">dashboard / <span className="font-semibold text-emerald-700">categories</span></p>
        </div>
        <button
          type="button"
          onClick={() => {
            resetForm();
            setFormOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white hover:bg-brand-strong"
        >
          <PlusIcon className="h-3.5 w-3.5" /> Add category
        </button>
      </div>

      <div className="space-y-3">
        {categories.map((c) => (
          <div key={c.id} className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-4 shadow-soft">
            <div className="flex min-w-0 items-center gap-3">
              <img src={c.image} alt="" className="h-12 w-12 rounded-xl border border-line bg-canvas object-contain p-1" />
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-ink">{c.name}</p>
                <p className="truncate text-xs text-muted">{c.description}</p>
                <p className="mt-0.5 text-[11px] text-muted">
                  {c.productCount ?? 0} available · {c.active ? 'Active' : 'Hidden'} {c.featured ? '· Featured' : ''}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => startEdit(c)}
                className="rounded-lg p-2 text-muted hover:bg-canvas hover:text-brand"
                title="Edit category"
              >
                <Edit3Icon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(c)}
                className="rounded-lg p-2 text-muted hover:bg-rose-50 hover:text-danger"
                title="Delete category"
              >
                <Trash2Icon className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {formOpen && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <motion.div
              className="absolute inset-0 bg-ink/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                if (!saving && !uploading) setFormOpen(false);
              }}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="category-form-title"
              className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-line bg-surface shadow-lift"
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
            >
              <form onSubmit={handleSubmit} className="space-y-4 p-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 id="category-form-title" className="font-display text-base font-bold">
                    {editing ? `Edit: ${editing.name}` : 'Add category'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setFormOpen(false)}
                    disabled={saving || uploading}
                    className="rounded-lg p-2 text-muted hover:bg-canvas hover:text-ink disabled:opacity-50"
                    aria-label="Close category form"
                  >
                    <XIcon className="h-4 w-4" />
                  </button>
                </div>
                <FormField label="Category name" id="cat-name">
                  <input id="cat-name" required value={name} onChange={(e) => setName(e.target.value)} className="input" />
                </FormField>
                <FormField label="Description" id="cat-desc">
                  <textarea
                    id="cat-desc"
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="input h-auto py-2"
                  />
                </FormField>
                <FormField label="Image URL or upload" id="cat-img">
                  <div className="flex gap-2">
                    <input
                      id="cat-img"
                      value={image}
                      onChange={(e) => setImage(e.target.value)}
                      className="input min-w-0 flex-1"
                    />
                    <label className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-line bg-canvas px-3 text-xs font-semibold text-ink hover:border-brand">
                      <UploadIcon className="h-4 w-4" />
                      {uploading ? 'Uploading...' : 'Upload'}
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        className="hidden"
                        onChange={handleImageUpload}
                        disabled={uploading}
                      />
                    </label>
                  </div>
                </FormField>
                {image && (
                  <div className="flex items-center gap-3 rounded-xl border border-line bg-canvas p-3">
                    <img
                      src={resolveProductImage(image)}
                      alt=""
                      className="h-14 w-14 rounded-lg border border-line bg-surface object-contain p-1"
                    />
                    <p className="text-xs text-muted">Category image preview</p>
                  </div>
                )}
                <FormField label="Display order" id="cat-order">
                  <input
                    id="cat-order"
                    type="number"
                    value={order}
                    onChange={(e) => setOrder(Number(e.target.value))}
                    className="input"
                  />
                </FormField>
                <div className="flex gap-5 text-sm">
                  <label className="inline-flex items-center gap-2">
                    <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} className="h-4 w-4 rounded text-brand" />
                    Active
                  </label>
                  <label className="inline-flex items-center gap-2">
                    <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} className="h-4 w-4 rounded text-brand" />
                    Featured on homepage
                  </label>
                </div>
                <div className="flex justify-end gap-2 border-t border-line pt-4">
                  <button
                    type="button"
                    onClick={() => setFormOpen(false)}
                    disabled={saving || uploading}
                    className="rounded-full border border-line px-4 py-2 text-xs font-semibold disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving || uploading}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2 text-xs font-semibold text-white hover:bg-brand-strong disabled:opacity-60"
                  >
                    <PlusIcon className="h-3.5 w-3.5" />
                    {saving ? 'Saving...' : editing ? 'Update category' : 'Add category'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
