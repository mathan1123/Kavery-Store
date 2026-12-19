import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Edit3Icon, PlusIcon, SearchIcon, Trash2Icon } from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../../contexts/StoreContext';
import { formatPrice } from '../../utils/format';
import { getTotalStock } from '../../utils/products';
import { useSeo } from '../../utils/seo';
import {
  getProductSearchableTamil,
  localizeCategoryName,
  localizeProductName,
  localizeVariantLabel,
  t,
  tx
} from '../../utils/localization';

export function AdminProducts() {
  const { adminProducts, categories, deleteProduct, locale } = useStore();
  useSeo(tx(locale, 'Products — Admin', 'பொருட்கள் — நிர்வாகம்'));
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [catFilter, setCatFilter] = useState('all');

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) setQuery(q);
  }, [searchParams]);

  const filtered = adminProducts.filter((p) => {
    if (catFilter !== 'all' && p.category !== catFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay = getProductSearchableTamil(p.id, p.name, p.description, p.category, p.unitNote);
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const handleDelete = async (id: string, name: string) => {
    const displayName = localizeProductName(id, name, locale);
    if (!window.confirm(tx(locale, `Delete "${displayName}"?`, `"${displayName}" நீக்கவா?`))) return;
    try {
      await deleteProduct(id);
      toast.success(tx(locale, `Deleted ${displayName}`, `${displayName} நீக்கப்பட்டது`));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : tx(locale, 'Could not delete product', 'பொருளை நீக்க முடியவில்லை'));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
            {tx(locale, 'Products', 'பொருட்கள்')} ({adminProducts.length})
          </h1>
          <p className="text-xs text-slate-500">
            {tx(locale, 'dashboard', 'முகப்பு')} /{' '}
            <span className="font-semibold text-emerald-700">{tx(locale, 'products', 'பொருட்கள்')}</span>
          </p>
        </div>
        <Link
          to="/admin/products/new"
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
        >
          <PlusIcon className="h-4 w-4" /> {tx(locale, 'Add product', 'பொருள் சேர்')}
        </Link>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 shadow-soft sm:flex-row">
        <div className="relative w-full sm:flex-1">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tx(locale, 'Search products...', 'பொருட்களைத் தேடுங்கள்...')}
            className="input h-10 pl-9"
          />
        </div>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="input h-10 w-full sm:w-56"
        >
          <option value="all">{t('allCategories', locale)}</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {localizeCategoryName(c.slug || c.id || c.name, locale, c.name)}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-line bg-canvas text-xs uppercase text-muted">
              <tr>
                <th className="px-4 py-3">{tx(locale, 'Product', 'பொருள்')}</th>
                <th className="px-4 py-3">{tx(locale, 'Category', 'வகை')}</th>
                <th className="px-4 py-3">{tx(locale, 'Pack sizes & prices', 'பேக் அளவுகள் & விலைகள்')}</th>
                <th className="px-4 py-3">{tx(locale, 'Total stock', 'மொத்த இருப்பு')}</th>
                <th className="px-4 py-3">{tx(locale, 'Status', 'நிலை')}</th>
                <th className="px-4 py-3 text-right">{tx(locale, 'Actions', 'செயல்கள்')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.map((p) => {
                const stock = getTotalStock(p);
                const catObj = categories.find((c) => c.slug === p.category);
                const catName = localizeCategoryName(catObj?.slug || p.category, locale, catObj?.name || p.category);
                const displayName = localizeProductName(p.id, p.name, locale);
                return (
                  <tr key={p.id} className="hover:bg-canvas/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt="" className="h-10 w-10 rounded-lg border border-line bg-canvas object-cover" />
                        <div>
                          <p className="font-semibold text-ink">{displayName}</p>
                          {p.featured && (
                            <span className="text-[10px] font-bold uppercase text-brand">{tx(locale, 'Featured', 'சிறப்பு')}</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted">{catName}</td>
                    <td className="px-4 py-3 text-xs">
                      <div className="flex flex-wrap gap-1">
                        {p.variants.map((v) => (
                          <span key={v.label} className="rounded-md border border-line bg-canvas px-1.5 py-0.5">
                            {localizeVariantLabel(v.label, locale)}: {formatPrice(v.price)}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3 align-middle whitespace-nowrap font-semibold">
                      {stock > 0 ? stock : <span className="text-danger">0 ({tx(locale, 'Out', 'இல்லை')})</span>}
                    </td>
                    <td className="px-4 py-3 align-middle whitespace-nowrap text-xs">
                      {!p.published || p.price <= 0 ? (
                        <span className="rounded-full bg-amber-100 px-2.5 py-1 font-semibold text-amber-900">
                          {tx(locale, 'Unpublished', 'வெளியிடப்படவில்லை')}
                        </span>
                      ) : stock > 0 ? (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-1 font-semibold text-emerald-900">
                          {tx(locale, 'Available', 'கிடைக்கிறது')}
                        </span>
                      ) : (
                        <span className="rounded-full bg-rose-100 px-2.5 py-1 font-semibold text-rose-800">
                          {t('outOfStock', locale)}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <Link
                          to={`/admin/products/${p.id}/edit`}
                          className="rounded-lg p-2 text-muted hover:bg-canvas hover:text-brand"
                          title={tx(locale, 'Edit product', 'பொருளைத் திருத்து')}
                        >
                          <Edit3Icon className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(p.id, p.name)}
                          className="rounded-lg p-2 text-muted hover:bg-rose-50 hover:text-danger"
                          title={tx(locale, 'Delete product', 'பொருளை நீக்கு')}
                        >
                          <Trash2Icon className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
