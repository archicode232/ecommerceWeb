// Mock product data
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  images?: string[]; // Multiple images for gallery
  rating: number;
  reviews: number;
  stock: number;
  tags: string[];
  variants?: {
    type: 'color' | 'size' | 'material';
    options: {
      value: string;
      label: string;
      available: boolean;
      colorHex?: string;
    }[];
  }[];
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export const categories = [
  { id: 'all', name: 'All Products', count: 24 },
  { id: 'electronics', name: 'Electronics', count: 8 },
  { id: 'fashion', name: 'Fashion', count: 6 },
  { id: 'home', name: 'Home & Living', count: 5 },
  { id: 'sports', name: 'Sports', count: 5 },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
    price: 199.99,
    originalPrice: 299.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=800&h=800&fit=crop',
    ],
    rating: 4.5,
    reviews: 128,
    stock: 45,
    tags: ['popular', 'sale'],
    variants: [
      {
        type: 'color',
        options: [
          { value: 'black', label: 'Black', available: true, colorHex: '#000000' },
          { value: 'white', label: 'White', available: true, colorHex: '#FFFFFF' },
          { value: 'blue', label: 'Blue', available: false, colorHex: '#2563EB' },
        ],
      },
    ],
  },
  {
    id: '2',
    name: 'Smart Watch',
    description: 'Fitness tracking smart watch with heart rate monitor and GPS',
    price: 249.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    rating: 4.7,
    reviews: 256,
    stock: 32,
    tags: ['popular'],
  },
  {
    id: '3',
    name: 'Designer Sunglasses',
    description: 'UV protection polarized sunglasses with premium frames',
    price: 89.99,
    originalPrice: 149.99,
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop',
    rating: 4.3,
    reviews: 89,
    stock: 67,
    tags: ['sale'],
  },
  {
    id: '4',
    name: 'Leather Backpack',
    description: 'Genuine leather backpack with laptop compartment',
    price: 129.99,
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop',
    rating: 4.6,
    reviews: 145,
    stock: 28,
    tags: ['popular'],
  },
  {
    id: '5',
    name: 'Yoga Mat',
    description: 'Non-slip eco-friendly yoga mat with carrying strap',
    price: 39.99,
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop',
    rating: 4.4,
    reviews: 92,
    stock: 120,
    tags: [],
  },
  {
    id: '6',
    name: 'Coffee Maker',
    description: 'Programmable coffee maker with thermal carafe',
    price: 79.99,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop',
    rating: 4.5,
    reviews: 167,
    stock: 41,
    tags: [],
  },
  {
    id: '7',
    name: 'Running Shoes',
    description: 'Lightweight running shoes with cushioned sole',
    price: 119.99,
    originalPrice: 159.99,
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&h=800&fit=crop',
    ],
    rating: 4.8,
    reviews: 203,
    stock: 55,
    tags: ['popular', 'sale'],
    variants: [
      {
        type: 'size',
        options: [
          { value: '7', label: 'US 7', available: true },
          { value: '8', label: 'US 8', available: true },
          { value: '9', label: 'US 9', available: true },
          { value: '10', label: 'US 10', available: true },
          { value: '11', label: 'US 11', available: false },
        ],
      },
      {
        type: 'color',
        options: [
          { value: 'black', label: 'Black', available: true, colorHex: '#000000' },
          { value: 'red', label: 'Red', available: true, colorHex: '#EF4444' },
          { value: 'blue', label: 'Blue', available: true, colorHex: '#3B82F6' },
        ],
      },
    ],
  },
  {
    id: '8',
    name: 'Desk Lamp',
    description: 'LED desk lamp with adjustable brightness and color temperature',
    price: 45.99,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop',
    rating: 4.2,
    reviews: 78,
    stock: 88,
    tags: [],
  },
  {
    id: '9',
    name: 'Wireless Keyboard',
    description: 'Mechanical wireless keyboard with RGB backlighting',
    price: 99.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop',
    rating: 4.6,
    reviews: 134,
    stock: 62,
    tags: ['popular'],
  },
  {
    id: '10',
    name: 'Denim Jacket',
    description: 'Classic denim jacket with modern fit',
    price: 69.99,
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500&h=500&fit=crop',
    rating: 4.4,
    reviews: 112,
    stock: 34,
    tags: [],
    variants: [
      {
        type: 'size',
        options: [
          { value: 's', label: 'Small', available: true },
          { value: 'm', label: 'Medium', available: true },
          { value: 'l', label: 'Large', available: true },
          { value: 'xl', label: 'X-Large', available: false },
        ],
      },
    ],
  },
  {
    id: '11',
    name: 'Blender',
    description: 'High-speed blender for smoothies and food processing',
    price: 89.99,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=500&h=500&fit=crop',
    rating: 4.5,
    reviews: 156,
    stock: 47,
    tags: [],
  },
  {
    id: '12',
    name: 'Basketball',
    description: 'Professional grade indoor/outdoor basketball',
    price: 29.99,
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?w=500&h=500&fit=crop',
    rating: 4.3,
    reviews: 85,
    stock: 95,
    tags: [],
  },
];

export const reviews: Review[] = [
  {
    id: 'r1',
    productId: '1',
    userId: 'u1',
    userName: 'John Doe',
    rating: 5,
    comment: 'Amazing sound quality! Best headphones I\'ve ever owned.',
    date: '2025-10-01',
  },
  {
    id: 'r2',
    productId: '1',
    userId: 'u2',
    userName: 'Jane Smith',
    rating: 4,
    comment: 'Great headphones, but a bit heavy for long sessions.',
    date: '2025-09-28',
  },
  {
    id: 'r3',
    productId: '2',
    userId: 'u3',
    userName: 'Mike Johnson',
    rating: 5,
    comment: 'Perfect fitness tracker. Battery lasts for days!',
    date: '2025-10-05',
  },
];
