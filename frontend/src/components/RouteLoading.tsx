import { useStore } from '../contexts/StoreContext';
import { tx } from '../utils/localization';

export function RouteLoading({ fullScreen = false }: { fullScreen?: boolean }) {
  const { locale } = useStore();
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex ${fullScreen ? 'min-h-screen' : 'min-h-[50vh]'} items-center justify-center text-sm text-muted`}
    >
      {tx(locale, 'Loading page...', 'பக்கம் ஏற்றப்படுகிறது...')}
    </div>
  );
}
