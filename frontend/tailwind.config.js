const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: token('brand'),
          strong: token('brand-strong'),
          soft: token('brand-soft'),
          accent: token('brand-accent'),
        },
        ink: token('ink'),
        muted: token('muted'),
        line: token('line'),
        canvas: token('canvas'),
        surface: token('surface'),
        danger: token('danger'),
        success: token('success'),
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Tamil', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'Noto Sans Tamil', 'ui-sans-serif', 'sans-serif'],
        serif: ['Playfair Display', 'Noto Sans Tamil', 'Georgia', 'serif'],
      },
      borderRadius: {
        card: 'var(--radius)',
      },
      boxShadow: {
        soft: '0 1px 2px rgb(17 24 39 / 0.04), 0 6px 18px -10px rgb(17 24 39 / 0.10)',
        lift: '0 4px 12px rgb(17 24 39 / 0.05), 0 18px 34px -14px rgb(17 24 39 / 0.14)',
      },
    },
  },
};
