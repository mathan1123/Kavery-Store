import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { useStore } from '../../contexts/StoreContext';
import { ProductForm } from '../../components/admin/ProductForm';
import { useSeo } from '../../utils/seo';
import type { ProductInput } from '../../types/store';

export function ProductEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProduct, addProduct, updateProduct } = useStore();
  const existing = id ? getProduct(id) : undefined;
  const [saving, setSaving] = useState(false);

  useSeo(existing ? `Edit ${existing.name} — Admin` : 'New Product — Admin');

  const handleSave = async (data: ProductInput) => {
    setSaving(true);
    try {
      if (existing) {
        await updateProduct(existing.id, data);
        toast.success(`Updated ${data.name}`);
      } else {
        await addProduct(data);
        toast.success(`Created ${data.name}`);
      }
      navigate('/admin/products');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not save product');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold">
          {existing ? `Edit: ${existing.name}` : 'Add new product'}
        </h1>
        <p className="text-sm text-muted">Configure category, description, image, pack sizes, prices and stock.</p>
      </div>

      <ProductForm
        initial={existing}
        saving={saving}
        onSave={handleSave}
        onCancel={() => navigate('/admin/products')}
      />
    </div>
  );
}
