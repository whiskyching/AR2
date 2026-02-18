export interface Product {
  id: string;
  name: string;
  nameEn: string;
  category: 'tshirt' | 'hoodie' | 'cap' | 'tote' | 'polo';
  basePrice: number;
  image: string;
  embroideryArea: { x: number; y: number; width: number; height: number };
  colors: ProductColor[];
  sizes: string[];
}

export interface ProductColor {
  id: string;
  name: string;
  hex: string;
}

export interface DesignElement {
  id: string;
  type: 'text' | 'image';
  content: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  color?: string;
  fontSize?: number;
  fontFamily?: string;
}

export interface CartItem {
  id: string;
  product: Product;
  design: DesignElement[];
  selectedColor: ProductColor;
  selectedSize: string;
  quantity: number;
  embroideryType: 'standard' | 'premium' | '3d';
  price: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  customerInfo: CustomerInfo;
  total: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered';
  createdAt: string;
}

export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}
