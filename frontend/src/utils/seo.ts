import { useEffect } from 'react';

export function useSeo(title: string, description?: string) {
  useEffect(() => {
    const hasBrand = title.includes('Kavery Stores') || title.includes('காவேரி ஸ்டோர்ஸ்');
    const brandSuffix = /[\u0B80-\u0BFF]/.test(title) ? 'காவேரி ஸ்டோர்ஸ்' : 'Kavery Stores';
    document.title = hasBrand ? title : `${title} · ${brandSuffix}`;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);
}
