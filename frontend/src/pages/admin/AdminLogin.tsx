import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheckIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../../contexts/StoreContext';
import { FormField } from '../../components/FormField';
import { useSeo } from '../../utils/seo';

export function AdminLogin() {
  useSeo('Store Staff Admin Login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await login(email, password, 'admin');
      if (!res.ok) {
        setError(res.error);
      } else {
        toast.success('Signed in to Kavery Stores Admin');
        navigate('/admin', { replace: true });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas p-4">
      <div className="w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-8">
        <div className="flex items-center gap-2.5 text-brand">
          <ShieldCheckIcon className="h-6 w-6" />
          <span className="font-display text-lg font-extrabold text-ink">Kavery Stores Staff Portal</span>
        </div>

        <h1 className="mt-4 font-display text-2xl font-extrabold">Admin sign in</h1>
        <p className="mt-1 text-sm text-muted">Role-limited access for Kavery Stores staff to manage products, stock and orders.</p>

        {error && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-danger">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <FormField label="Staff email" id="adm-email">
            <input
              id="adm-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
              placeholder="Enter your staff email"
            />
          </FormField>
          <FormField label="Password" id="adm-pass">
            <input
              id="adm-pass"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input"
              placeholder="••••••••"
            />
          </FormField>
          <button
            type="submit"
            disabled={loading}
            className="h-11 w-full rounded-full bg-brand text-sm font-semibold text-white hover:bg-brand-strong disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign in to admin'}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs text-muted">
          <Link to="/" className="hover:text-brand">← Back to storefront</Link>
        </div>
      </div>
    </div>
  );
}
