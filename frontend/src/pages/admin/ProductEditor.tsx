import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { useStore } from '../../contexts/StoreContext';
import { ProductForm } from '../../components/admin/ProductForm';
import { useSeo } from '../../utils/seo';
import { localizeProductName, tx } from '../../utils/localization';
import type { ProductInput } from '../../types/store';

export function ProductEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProduct, addProduct, updateProduct, locale } = useStore();
  const existing = id ? getProduct(id) : undefined;
  const [saving, setSaving] = useState(false);

  const existingTitle = existing ? localizeProductName(existing.id, existing.name, locale) : '';

  useSeo(
    existing
      ? tx(locale, `Edit ${existingTitle} — Admin`, `${existingTitle} திருத்து — நிர்வாகம்`)
      : tx(locale, 'New Product — Admin', 'புதிய பொருள் — நிர்வாகம்')
  );

  const handleSave = async (data: ProductInput) => {
    setSaving(true);
    try {
      if (existing) {
        await updateProduct(existing.id, data);
        toast.success(tx(locale, `Updated ${data.name}`, `${data.name} புதுப்பிக்கப்பட்டது`));
      } else {
        await addProduct(data);
        toast.success(tx(locale, `Created ${data.name}`, `${data.name} உருவாக்கப்பட்டது`));
      }
      navigate('/admin/products');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : tx(locale, 'Could not save product', 'பொருளைச் சேமிக்க முடியவில்லை'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold">
          {existing
            ? tx(locale, `Edit: ${existingTitle}`, `திருத்து: ${existingTitle}`)
            : tx(locale, 'Add new product', 'புதிய பொருள் சேர்')}
        </h1>
        <p className="text-sm text-muted">
          {tx(
            locale,
            'Configure category, description, image, pack sizes, prices and stock.',
            'வகை, விளக்கம், படம், பேக் அளவுகள், விலைகள் மற்றும் இருப்பை உள்ளமைக்கவும்.'
          )}
        </p>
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
