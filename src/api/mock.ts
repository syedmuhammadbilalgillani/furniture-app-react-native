import { categories } from '@/constants/categories';
import type { ApiListResponse, Order, Product, ProductFilter, Quote, User } from '@/types';

const wait = (ms = 450) => new Promise((resolve) => setTimeout(resolve, ms));

const image = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Aurelia Walnut Sofa',
    description: 'A deep-seat luxury sofa crafted with kiln-dried solid wood and premium linen upholstery.',
    price: 2490,
    rating: 4.9,
    reviewsCount: 128,
    category: 'Sofas',
    material: 'Solid Wood',
    color: 'Walnut',
    dimensions: '92W x 38D x 32H in',
    warranty: '5 years frame warranty',
    images: [image('photo-1555041469-a586c61ea9bc'), image('photo-1616486338812-3dadae4b4ace')],
    tags: ['Luxury', 'Featured', 'Customizable'],
  },
  {
    id: 'p2',
    name: 'Maison Oak Dining Set',
    description: 'A modern six-seater dining collection with sculpted oak legs and smooth matte finishing.',
    price: 3190,
    rating: 4.8,
    reviewsCount: 96,
    category: 'Dining',
    material: 'Solid Wood',
    color: 'Oak',
    dimensions: '84W x 40D x 30H in',
    warranty: '3 years finish warranty',
    images: [image('photo-1617806118233-18e1de247200'), image('photo-1604578762246-41134e37f9cc')],
    tags: ['Trending', 'Dining'],
  },
  {
    id: 'p3',
    name: 'Noir Executive Desk',
    description: 'A charcoal-toned executive desk with cable management, hidden drawers and brass accents.',
    price: 1890,
    rating: 4.7,
    reviewsCount: 54,
    category: 'Office',
    material: 'Veneer',
    color: 'Charcoal',
    dimensions: '72W x 30D x 30H in',
    warranty: '2 years warranty',
    images: [image('photo-1497366754035-f200968a6e72'), image('photo-1518005020951-eccb494ad742')],
    tags: ['Office', 'Premium'],
  },
  {
    id: 'p4',
    name: 'Serene Platform Bed',
    description: 'Low-profile platform bed with soft headboard, hidden storage and premium fabric finish.',
    price: 2290,
    rating: 4.9,
    reviewsCount: 173,
    category: 'Beds',
    material: 'Plywood',
    color: 'Beige',
    dimensions: 'King 80W x 84D x 42H in',
    warranty: '5 years structure warranty',
    images: [image('photo-1505693416388-ac5ce068fe85'), image('photo-1616594039964-ae9021a400a0')],
    tags: ['Bedroom', 'Best Seller'],
  },
  {
    id: 'p5',
    name: 'Arden Walk-in Wardrobe',
    description: 'Custom wardrobe system with modular shelves, LED lighting and soft-close accessories.',
    price: 4590,
    rating: 4.8,
    reviewsCount: 41,
    category: 'Wardrobes',
    material: 'MDF',
    color: 'Ivory',
    dimensions: 'Custom sizing available',
    warranty: '3 years hardware warranty',
    images: [image('photo-1618220179428-22790b461013'), image('photo-1600585154526-990dced4db0d')],
    tags: ['Custom', 'Wardrobe'],
  },
  {
    id: 'p6',
    name: 'Luna Outdoor Lounge',
    description: 'Weather-resistant outdoor lounge set with washable cushions and powder-coated frame.',
    price: 2890,
    rating: 4.6,
    reviewsCount: 63,
    category: 'Outdoor',
    material: 'Plywood',
    color: 'Walnut',
    dimensions: 'Modular set',
    warranty: '2 years outdoor warranty',
    images: [image('photo-1600210492486-724fe5c67fb0'), image('photo-1600607687939-ce8a6c25118c')],
    tags: ['Outdoor', 'New Arrival'],
  },
];

export const quotes: Quote[] = [
  {
    id: 'q1',
    title: 'Custom L-shaped sofa quotation',
    status: 'Pending',
    amount: 3600,
    createdAt: '2026-05-22',
    consultant: 'Maya R.',
    message: 'Factory team is validating fabric availability and delivery timeline.',
  },
  {
    id: 'q2',
    title: 'Walk-in wardrobe quotation',
    status: 'Approved',
    amount: 5200,
    createdAt: '2026-05-14',
    consultant: 'Daniel K.',
    message: 'Approved quote is ready for deposit payment.',
  },
];

export const orders: Order[] = [
  {
    id: 'o1',
    orderNo: 'LC-2041',
    productName: 'Serene Platform Bed',
    amount: 2290,
    status: 'Manufacturing',
    placedAt: '2026-05-16',
    deliveryAddress: '221 Luxe Avenue, New York, NY',
    timeline: [
      { label: 'Pending', date: '2026-05-16', completed: true },
      { label: 'Confirmed', date: '2026-05-17', completed: true },
      { label: 'Manufacturing', date: '2026-05-20', completed: true },
      { label: 'Quality Check', completed: false },
      { label: 'Ready For Delivery', completed: false },
      { label: 'Delivered', completed: false },
    ],
  },
  {
    id: 'o2',
    orderNo: 'LC-1987',
    productName: 'Maison Oak Dining Set',
    amount: 3190,
    status: 'Ready For Delivery',
    placedAt: '2026-05-08',
    deliveryAddress: '84 Walnut Street, Brooklyn, NY',
    timeline: [
      { label: 'Pending', date: '2026-05-08', completed: true },
      { label: 'Confirmed', date: '2026-05-09', completed: true },
      { label: 'Manufacturing', date: '2026-05-12', completed: true },
      { label: 'Quality Check', date: '2026-05-18', completed: true },
      { label: 'Ready For Delivery', date: '2026-05-25', completed: true },
      { label: 'Delivered', completed: false },
    ],
  },
];

export const mockApi = {
  async login(identifier: string, password: string): Promise<{ user: User; token: string }> {
    await wait();
    if (!identifier || !password) throw new Error('Invalid credentials');
    return {
      user: {
        id: 'u1',
        name: 'Sophia Carter',
        email: 'sophia@example.com',
        phone: '+1 555 123 4567',
        avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?fit=crop&w=300&q=80',
      },
      token: 'mock-production-token',
    };
  },

  async register(payload: { name: string; email: string; phone: string; password: string }) {
    await wait();
    return {
      user: { id: 'u1', name: payload.name, email: payload.email, phone: payload.phone },
      token: 'mock-production-token',
    };
  },

  async getCategories() {
    await wait(250);
    return categories;
  },

  async getProducts(filter: ProductFilter = {}): Promise<ApiListResponse<Product>> {
    await wait();
    let data = [...products];
    if (filter.search) {
      const q = filter.search.toLowerCase();
      data = data.filter((product) => product.name.toLowerCase().includes(q));
    }
    if (filter.category) data = data.filter((product) => product.category === filter.category);
    if (filter.material) data = data.filter((product) => product.material === filter.material);
    if (filter.color) data = data.filter((product) => product.color === filter.color);
    if (filter.minPrice) data = data.filter((product) => product.price >= Number(filter.minPrice));
    if (filter.maxPrice) data = data.filter((product) => product.price <= Number(filter.maxPrice));
    if (filter.sort === 'price_asc') data.sort((a, b) => a.price - b.price);
    if (filter.sort === 'price_desc') data.sort((a, b) => b.price - a.price);
    if (filter.sort === 'rating') data.sort((a, b) => b.rating - a.rating);
    return { data };
  },

  async getProduct(id: string) {
    await wait();
    const product = products.find((item) => item.id === id);
    if (!product) throw new Error('Product not found');
    return product;
  },

  async getRelatedProducts(id: string) {
    await wait(250);
    const product = products.find((item) => item.id === id);
    return products.filter((item) => item.id !== id && item.category === product?.category).slice(0, 4);
  },

  async getQuotes() {
    await wait();
    return quotes;
  },

  async getOrders() {
    await wait();
    return orders;
  },

  async getOrder(id: string) {
    await wait();
    const order = orders.find((item) => item.id === id);
    if (!order) throw new Error('Order not found');
    return order;
  },

  async submitCustomOrder() {
    await wait(700);
    return { id: 'co_1001', status: 'Pending' as const };
  },
};
