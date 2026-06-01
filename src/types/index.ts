export type ID = string;

export type User = {
  id: ID;
  name: string;
  email: string;
  phone: string;
  avatarUrl?: string;
};

export type Category = {
  id: ID;
  name: string;
  imageUrl: string;
};

export type Product = {
  id: ID;
  name: string;
  description: string;
  price: number;
  rating: number;
  reviewsCount: number;
  category: string;
  material: string;
  color: string;
  dimensions: string;
  warranty: string;
  images: string[];
  tags: string[];
};

export type ProductFilter = {
  search?: string;
  category?: string;
  material?: string;
  color?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: 'featured' | 'price_asc' | 'price_desc' | 'rating';
};

export type QuoteStatus = 'Pending' | 'Approved' | 'Rejected';

export type Quote = {
  id: ID;
  title: string;
  status: QuoteStatus;
  amount: number;
  createdAt: string;
  consultant: string;
  message: string;
};

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Manufacturing'
  | 'Quality Check'
  | 'Ready For Delivery'
  | 'Delivered';

export type Order = {
  id: ID;
  orderNo: string;
  productName: string;
  amount: number;
  status: OrderStatus;
  placedAt: string;
  deliveryAddress: string;
  timeline: Array<{ label: OrderStatus; date?: string; completed: boolean }>;
};

export type CustomOrderDraft = {
  furnitureType?: string;
  length?: string;
  width?: string;
  height?: string;
  material?: string;
  color?: string;
  referenceImages: string[];
  notes?: string;
};

export type ApiListResponse<T> = {
  data: T[];
  nextCursor?: string;
};
