/**
 * Format un prix avec séparateurs de milliers
 */
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

/**
 * Calcule le pourcentage de réduction
 */
export const calculateDiscount = (price: number, originalPrice?: number): number => {
  if (!originalPrice) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
};

/**
 * Génère un identifiant unique
 */
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

/**
 * Formate une date
 */
export const formatDate = (date: string | Date): string => {
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date));
};

/**
 * Calcule le total du panier
 */
export const calculateCartTotal = (items: Array<{ price: number; quantity: number }>): number => {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
};

/**
 * Simule un délai
 */
export const delay = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

/**
 * Vérifie si l'écran est mobile
 */
export const isMobile = (): boolean => {
  return window.innerWidth < 768;
};

/**
 * Vérifie si l'écran est tablette
 */
export const isTablet = (): boolean => {
  return window.innerWidth >= 768 && window.innerWidth < 1024;
};

/**
 * Vérifie si l'écran est desktop
 */
export const isDesktop = (): boolean => {
  return window.innerWidth >= 1024;
};