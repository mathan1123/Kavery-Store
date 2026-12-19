import { useStore } from '../contexts/StoreContext';
import { tx } from '../utils/localization';

export function ProductLoadNotice({ message }: { message?: string }) {
  const { locale } = useStore();
  return (
    <div className="flex items-center justify-center p-8 text-sm text-muted animate-pulse">
      <span className="mr-2 inline-block h-2 w-2 rounded-full bg-brand"></span>
      {message || tx(locale, 'Loading products...', 'பொருட்கள் ஏற்றப்படுகின்றன...')}
    </div>
  );
}
