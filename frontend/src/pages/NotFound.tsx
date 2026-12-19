import { Link } from 'react-router-dom';
import { useStore } from '../contexts/StoreContext';
import { useSeo } from '../utils/seo';
import { tx } from '../utils/localization';

export function NotFound() {
  const { locale } = useStore();
  useSeo(tx(locale, 'Page Not Found', 'பக்கம் கிடைக்கவில்லை'));
  return (
    <div className="container-page py-20 text-center">
      <p className="text-xs font-bold uppercase tracking-wider text-brand">404</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold">
        {tx(locale, 'Page not found', 'பக்கம் கிடைக்கவில்லை')}
      </h1>
      <p className="mt-2 text-sm text-muted">
        {tx(
          locale,
          'The page you requested does not exist on Kavery Stores.',
          'நீங்கள் கோரிய பக்கம் காவேரி ஸ்டோர்ஸில் இல்லை.'
        )}
      </p>
      <Link to="/" className="mt-6 inline-flex rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-strong">
        {tx(locale, 'Return to homepage', 'முகப்பு பக்கத்திற்குத் திரும்பு')}
      </Link>
    </div>
  );
}
