import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheckIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../../contexts/StoreContext';
import { FormField } from '../../components/FormField';
import { useSeo } from '../../utils/seo';
import { tx } from '../../utils/localization';

export function AdminLogin() {
  const { login, locale, setLocale } = useStore();
  useSeo(tx(locale, 'Store Staff Admin Login', 'கடை பணியாளர் நிர்வாக உள்நுழைவு'));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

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
        toast.success(tx(locale, 'Signed in to Kavery Stores Admin', 'காவேரி ஸ்டோர்ஸ் நிர்வாகத்தில் உள்நுழைந்தீர்கள்'));
        navigate('/admin', { replace: true });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas p-4">
      <div className="w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-8">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 text-brand">
            <ShieldCheckIcon className="h-6 w-6" />
            <span className="font-display text-lg font-extrabold text-ink">
              {tx(locale, 'Kavery Stores Staff Portal', 'காவேரி ஸ்டோர்ஸ் பணியாளர் தளம்')}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setLocale(locale === 'en' ? 'ta' : 'en')}
            className="flex h-8 items-center rounded-full border border-line bg-canvas px-2.5 text-[11px] font-extrabold text-ink transition-colors hover:border-brand hover:text-brand"
            aria-label={locale === 'en' ? 'Switch to Tamil' : 'Switch to English'}
          >
            {locale === 'en' ? 'தமிழ்' : 'English'}
          </button>
        </div>

        <h1 className="mt-4 font-display text-2xl font-extrabold">{tx(locale, 'Admin sign in', 'நிர்வாக உள்நுழைவு')}</h1>
        <p className="mt-1 text-sm text-muted">
          {tx(
            locale,
            'Role-limited access for Kavery Stores staff to manage products, stock and orders.',
            'பொருட்கள், இருப்பு மற்றும் ஆர்டர்களை நிர்வகிக்க காவேரி ஸ்டோர்ஸ் பணியாளர்களுக்கான அனுமதி.'
          )}
        </p>

        {error && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-danger">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <FormField label={tx(locale, 'Staff email', 'பணியாளர் மின்னஞ்சல்')} id="adm-email">
            <input
              id="adm-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
              placeholder={tx(locale, 'Enter your staff email', 'உங்கள் பணியாளர் மின்னஞ்சலை உள்ளிடவும்')}
            />
          </FormField>
          <FormField label={tx(locale, 'Password', 'கடவுச்சொல்')} id="adm-pass">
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
            {loading ? tx(locale, 'Signing in...', 'உள்நுழைகிறது...') : tx(locale, 'Sign in to admin', 'நிர்வாகத்தில் உள்நுழைக')}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs text-muted">
          <Link to="/" className="hover:text-brand">← {tx(locale, 'Back to storefront', 'கடைக்குத் திரும்பு')}</Link>
        </div>
      </div>
    </div>
  );
}
