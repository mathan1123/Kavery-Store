import { Link } from 'react-router-dom';
import { useSeo } from '../utils/seo';

export function NotFound() {
  useSeo('Page Not Found');
  return (
    <div className="container-page py-20 text-center">
      <p className="text-xs font-bold uppercase tracking-wider text-brand">404</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold">Page not found</h1>
      <p className="mt-2 text-sm text-muted">The page you requested does not exist on Kavery Stores.</p>
      <Link to="/" className="mt-6 inline-flex rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-strong">
        Return to homepage
      </Link>
    </div>
  );
}
