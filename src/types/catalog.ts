export type CategorySlug =
'papan-pernikahan' |
'papan-duka' |
'papan-selamat' |
'buket-wisuda' |
'buket-romantis' |
'buket-perayaan' |
'standing-flower' |
'bunga-meja' |
'buket-balon' |
'buket-artificial';

export type CustomizationKind = 'board' | 'bouquet' | 'arrangement' | 'balloon' | 'artificial';

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
  secondaryImage: string;
  customization: CustomizationKind;
}

export interface ProductSeed {
  id: string;
  name: string;
  category: CategorySlug;
  description: string;
  price: number;
  image: string;
  featured?: boolean;
}

export interface Product extends ProductSeed {
  badge?: string;
  active: boolean;
  updatedAt: string;
  updatedBy: string;
}

export interface CustomizationField {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'select';
  options?: string[];
  placeholder?: string;
}

export interface CustomizationEntry {
  key: string;
  label: string;
  value: string;
}

export interface CartItem {
  lineId: string;
  productId: string;
  name: string;
  category: CategorySlug;
  price: number;
  image: string;
  quantity: number;
  customization: CustomizationEntry[];
}