import { motion } from 'framer-motion';
import { STORE_INFO } from '../data/catalog';
import { useStore } from '../contexts/StoreContext';
import { tx } from '../utils/localization';
import { EASE_SMOOTH } from './MotionPrimitives';

export function WhatsAppButton() {
  const { locale } = useStore();
  const message = encodeURIComponent(
    `Hello ${STORE_INFO.name}, I would like to enquire about an order from your online store.`
  );
  const href = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${message}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={tx(locale, 'Chat on WhatsApp with Kavery Stores', 'காவேரி ஸ்டோர்ஸுடன் வாட்ஸ்அப்பில் உரையாடுங்கள்')}
      title={tx(locale, 'WhatsApp Kavery Stores', 'வாட்ஸ்அப் காவேரி ஸ்டோர்ஸ்')}
      initial={{ opacity: 0, y: 16, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.35, ease: EASE_SMOOTH }}
      whileHover={{ y: -3, scale: 1.04 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#22C55E] px-3.5 py-2 text-xs font-bold text-white shadow-lift ring-2 ring-white/90 transition-colors hover:bg-[#16A34A] sm:bottom-5 sm:right-5 sm:px-4 sm:py-2.5 sm:text-sm"
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40" aria-hidden />
        <svg viewBox="0 0 24 24" className="relative h-5 w-5 fill-current" aria-hidden>
          <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3ZM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z" />
        </svg>
      </span>
      <span>{tx(locale, 'WhatsApp Us', 'வாட்ஸ்அப்')}</span>
    </motion.a>
  );
}
