import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { StoreIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../contexts/StoreContext';
import { FormField } from '../components/FormField';
import { useSeo } from '../utils/seo';

export function Login() {
  useSeo('Customer Sign In & Registration', 'Sign in or create a Kavery Stores customer account to place orders and view order history.');
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, register } = useStore();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const redirect = params.get('redirect') || '/account';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res =
        mode === 'login'
          ? await login(email, password, 'customer')
          : await register(name, email, password, phone);
      if (!res.ok) {
        setError(res.error);
      } else {
        toast.success(mode === 'login' ? 'Signed in to Kavery Stores' : 'Account created successfully');
        navigate(redirect, { replace: true });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-page flex min-h-[75vh] items-center justify-center py-12">
      <div className="w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-8">
        <div className="flex items-center gap-2.5 text-brand">
          <StoreIcon className="h-6 w-6" />
          <span className="font-display text-lg font-extrabold text-ink">Kavery Stores</span>
        </div>

        <h1 className="mt-4 font-display text-2xl font-extrabold">
          {mode === 'login' ? 'Customer sign in' : 'Create customer account'}
        </h1>
        <p className="mt-1 text-sm text-muted">
          {redirect.includes('/cart') || redirect.includes('/checkout')
            ? 'Sign in or create a customer account to continue — your selected item will be added automatically.'
            : mode === 'login'
              ? 'Sign in to manage your cart, checkout and view your order history.'
              : 'Register once for faster checkout and order tracking.'}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-1 rounded-xl bg-canvas p-1">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
              mode === 'login' ? 'bg-surface text-ink shadow-sm' : 'text-muted hover:text-ink'
            }`}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
              mode === 'register' ? 'bg-surface text-ink shadow-sm' : 'text-muted hover:text-ink'
            }`}
          >
            Create account
          </button>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-danger">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {mode === 'register' && (
            <>
              <FormField label="Full name" id="auth-name">
                <input
                  id="auth-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input"
                  placeholder="Your full name"
                />
              </FormField>
              <FormField label="Phone / WhatsApp number" id="auth-phone">
                <input
                  id="auth-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="input"
                  placeholder="e.g. 9876543210"
                />
              </FormField>
            </>
          )}

          <FormField label="Email address" id="auth-email">
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
              placeholder="name@example.com"
            />
          </FormField>

          <FormField
            label="Password"
            id="auth-password"
            hint={mode === 'register' ? 'Minimum 8 characters including letters and numbers' : undefined}
          >
            <input
              id="auth-password"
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
            className="h-11 w-full rounded-full bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-strong disabled:opacity-60"
          >
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}
          </button>
        </form>

      </div>
    </div>
  );
}
