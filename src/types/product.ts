export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  category: string;
  inStock: boolean;
  benefits: string[];
  includes: string[];
  howToUse: string[];
  badge?: string;
}

export interface CartItem extends Product {
  quantity: number;
}
