import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { StoreIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../contexts/StoreContext';
import { FormField } from '../components/FormField';
import { useSeo } from '../utils/seo';
import { localizeStoreName, tx } from '../utils/localization';

export function Login() {
  const { login, register, locale } = useStore();
  useSeo(
    tx(locale, 'Customer Sign In & Registration', 'வாடிக்கையாளர் உள்நுழைவு & பதிவு'),
    tx(
      locale,
      'Sign in or create a Kavery Stores customer account to place orders and view order history.',
      'ஆர்டர்கள் செய்யவும் ஆர்டர் வரலாற்றைப் பார்க்கவும் காவேரி ஸ்டோர்ஸ் வாடிக்கையாளர் கணக்கில் உள்நுழையவும் அல்லது புதிய கணக்கு உருவாக்கவும்.'
    )
  );
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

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
        toast.success(
          mode === 'login'
            ? tx(locale, 'Signed in to Kavery Stores', 'காவேரி ஸ்டோர்ஸில் உள்நுழைந்தீர்கள்')
            : tx(locale, 'Account created successfully', 'கணக்கு வெற்றிகரமாக உருவாக்கப்பட்டது')
        );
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
          <span className="font-display text-lg font-extrabold text-ink">{localizeStoreName(locale)}</span>
        </div>

        <h1 className="mt-4 font-display text-2xl font-extrabold">
          {mode === 'login'
            ? tx(locale, 'Customer sign in', 'வாடிக்கையாளர் உள்நுழைவு')
            : tx(locale, 'Create customer account', 'வாடிக்கையாளர் கணக்கு உருவாக்கு')}
        </h1>
        <p className="mt-1 text-sm text-muted">
          {redirect.includes('/cart') || redirect.includes('/checkout')
            ? tx(
                locale,
                'Sign in or create a customer account to continue — your selected item will be added automatically.',
                'தொடர உள்நுழையவும் அல்லது புதிய கணக்கு உருவாக்கவும் — நீங்கள் தேர்ந்தெடுத்த பொருள் தானாகவே சேர்க்கப்படும்.'
              )
            : mode === 'login'
              ? tx(
                  locale,
                  'Sign in to manage your cart, checkout and view your order history.',
                  'உங்கள் வண்டி, செக்அவுட் மற்றும் ஆர்டர் வரலாற்றை நிர்வகிக்க உள்நுழையவும்.'
                )
              : tx(
                  locale,
                  'Register once for faster checkout and order tracking.',
                  'விரைவான செக்அவுட் மற்றும் ஆர்டர் கண்காணிப்புக்கு ஒருமுறை பதிவு செய்யவும்.'
                )}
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
            {tx(locale, 'Sign in', 'உள்நுழைவு')}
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
            {tx(locale, 'Create account', 'கணக்கு உருவாக்கு')}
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
              <FormField label={tx(locale, 'Full name', 'முழுப்பெயர்')} id="auth-name">
                <input
                  id="auth-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input"
                  placeholder={tx(locale, 'Your full name', 'உங்கள் முழுப்பெயர்')}
                />
              </FormField>
              <FormField label={tx(locale, 'Phone / WhatsApp number', 'தொலைபேசி / வாட்ஸ்அப் எண்')} id="auth-phone">
                <input
                  id="auth-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="input"
                  placeholder={tx(locale, 'e.g. 9876543210', 'எ.கா. 9876543210')}
                />
              </FormField>
            </>
          )}

          <FormField label={tx(locale, 'Email address', 'மின்னஞ்சல் முகவரி')} id="auth-email">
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
            label={tx(locale, 'Password', 'கடவுச்சொல்')}
            id="auth-password"
            hint={
              mode === 'register'
                ? tx(locale, 'Minimum 8 characters including letters and numbers', 'எழுத்துக்கள் மற்றும் எண்கள் உட்பட குறைந்தது 8 எழுத்துக்கள்')
                : undefined
            }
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
            {loading
              ? tx(locale, 'Please wait...', 'காத்திருக்கவும்...')
              : mode === 'login'
                ? tx(locale, 'Sign in', 'உள்நுழைவு')
                : tx(locale, 'Create account', 'கணக்கு உருவாக்கு')}
          </button>
        </form>

      </div>
    </div>
  );
}
