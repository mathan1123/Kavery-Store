import { MinusIcon, PlusIcon } from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { t } from '../utils/localization';

interface QuantityStepperProps {
  value: number;
  max: number;
  onChange: (value: number) => void;
  size?: 'sm' | 'md';
}

export function QuantityStepper({ value, max, onChange, size = 'md' }: QuantityStepperProps) {
  const { locale } = useStore();
  const h = size === 'sm' ? 'h-9' : 'h-11';
  const btn =
    'flex h-full w-9 items-center justify-center text-ink transition-colors duration-150 hover:bg-ink/5 disabled:opacity-30 disabled:hover:bg-transparent';
  return (
    <div className={`inline-flex ${h} shrink-0 items-center overflow-hidden rounded-full border border-line bg-surface`}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label={t('decreaseQuantity', locale)}>
        <MinusIcon className="h-4 w-4" />
      </button>
      <span className="w-8 text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label={t('increaseQuantity', locale)}>
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
