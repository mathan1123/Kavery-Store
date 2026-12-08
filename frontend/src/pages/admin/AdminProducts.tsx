import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit3Icon, PlusIcon, SearchIcon, Trash2Icon } from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../../contexts/StoreContext';
import { formatPrice } from '../../utils/format';
import { getTotalStock } from '../../utils/products';
import { useSeo } from '../../utils/seo';

export function AdminProducts() {
  useSeo('Products — Admin');
  const { adminProducts, categories, deleteProduct } = useStore();
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState('all');

  const filtered = adminProducts.filter((p) => {
    if (catFilter !== 'all' && p.category !== catFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    try {
      await deleteProduct(id);
      toast.success(`Deleted ${name}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not delete product');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">Products ({adminProducts.length})</h1>
          <p className="text-xs text-slate-500">dashboard / <span className="font-semibold text-emerald-700">products</span></p>
        </div>
        <Link
          to="/admin/products/new"
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
        >
          <PlusIcon className="h-4 w-4" /> Add product
        </Link>
      </div>

      <div className="flex flex-wrap gap-3 rounded-2xl border border-line bg-surface p-4 shadow-soft">
        <div className="relative flex-1 min-w-[200px]">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="input h-10 pl-9"
          />
        </div>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="input h-10 w-auto min-w-[200px]"
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line bg-canvas text-xs uppercase text-muted">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Pack sizes & prices</th>
                <th className="px-4 py-3">Total stock</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.map((p) => {
                const stock = getTotalStock(p);
                const catName = categories.find((c) => c.slug === p.category)?.name || p.category;
                return (
                  <tr key={p.id} className="hover:bg-canvas/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt="" className="h-10 w-10 rounded-lg border border-line bg-canvas object-contain p-1" />
                        <div>
                          <p className="font-semibold text-ink">{p.name}</p>
                          {p.featured && (
                            <span className="text-[10px] font-bold uppercase text-brand">Featured</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted">{catName}</td>
                    <td className="px-4 py-3 text-xs">
                      <div className="flex flex-wrap gap-1">
                        {p.variants.map((v) => (
                          <span key={v.label} className="rounded-md border border-line bg-canvas px-1.5 py-0.5">
                            {v.label}: {formatPrice(v.price)}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3 align-middle whitespace-nowrap font-semibold">
                      {stock > 0 ? stock : <span className="text-danger">0 (Out)</span>}
                    </td>
                    <td className="px-4 py-3 align-middle whitespace-nowrap text-xs">
                      {!p.published || p.price <= 0 ? (
                        <span className="rounded-full bg-amber-100 px-2.5 py-1 font-semibold text-amber-900">
                          Unpublished
                        </span>
                      ) : stock > 0 ? (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-1 font-semibold text-emerald-900">
                          Available
                        </span>
                      ) : (
                        <span className="rounded-full bg-rose-100 px-2.5 py-1 font-semibold text-rose-800">
                          Out of stock
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <Link
                          to={`/admin/products/${p.id}/edit`}
                          className="rounded-lg p-2 text-muted hover:bg-canvas hover:text-brand"
                          title="Edit product"
                        >
                          <Edit3Icon className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(p.id, p.name)}
                          className="rounded-lg p-2 text-muted hover:bg-rose-50 hover:text-danger"
                          title="Delete product"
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
