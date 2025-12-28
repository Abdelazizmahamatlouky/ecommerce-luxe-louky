export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  tags: string[];
  features: string[];
  specifications: Record<string, string>;
  stock: number;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isExclusive?: boolean;
  isBestSeller?: boolean;
  isLimited?: boolean;
  colors: Array<{
    name: string;
    value: string;
    image: string;
  }>;
  sizes: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor: string;
  selectedSize: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  avatar: string;
  membership: 'standard' | 'premium' | 'gold';
  joinedDate: string;
  lastLogin: string;
  stats: {
    orders: number;
    favorites: number;
    totalSpent: number;
  };
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  trackingNumber?: string;
}