const API_BASE = import.meta.env.VITE_API_URL || `${window.location.protocol}//${window.location.hostname}:5000/api`;
export const AUTH_EXPIRED_EVENT = 'kavery:auth-expired';

const LEGACY_IMAGE_UPGRADES: Record<string, string> = {
  '/images/kavery-hero.jpg': '/images/hero-fresh-groceries.jpg',
  '/images/hero-heritage-rice.jpg': '/hero/hero-wide-grocery.jpg',
  '/images/categories/cat-grains.svg': '/images/categories/cat-grains.jpg',
  '/images/categories/cat-dryfruits.svg': '/images/categories/cat-dryfruits.jpg',
  '/images/categories/cat-feed.svg': '/images/categories/cat-feed.jpg'
};

export function resolveProductImage(image: string): string {
  if (!image) return '/images/categories/cat-grains.jpg';
  if (LEGACY_IMAGE_UPGRADES[image]) return LEGACY_IMAGE_UPGRADES[image];
  if (!image.startsWith('/uploads/')) return image;
  return new URL(image, new URL(API_BASE, window.location.origin)).toString();
}

export function uploadProductImage(file: File): Promise<{ image: string }> {
  const body = new FormData();
  body.append('image', file);
  return apiRequest<{ image: string }>('/products/image', { method: 'POST', body });
}

export function getAuthToken(): string | null {
  return localStorage.getItem('kavery.auth.token');
}

export function setAuthToken(token: string | null): void {
  if (token) localStorage.setItem('kavery.auth.token', token);
  else localStorage.removeItem('kavery.auth.token');
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body && !(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  const token = getAuthToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);

  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  } catch {
    const error = new Error('Cannot reach the server. Please make sure the backend API is running.');
    Object.assign(error, { status: 0 });
    throw error;
  }

  const data = await response.json().catch(() => ({
    message: response.status === 429 ? 'Too many attempts. Please wait a few minutes.' : 'Invalid server response'
  }));
  if (!response.ok) {
    if (response.status === 401 && token) {
      setAuthToken(null);
      window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT));
    }
    const message = response.status === 401 && token
      ? 'Your session expired. Please sign in again.'
      : data.message || `Request failed (${response.status})`;
    const error = new Error(message);
    Object.assign(error, { status: response.status });
    throw error;
  }
  return data as T;
}
