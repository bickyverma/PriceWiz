import headphoneImg from '@assets/stock_images/wireless_noise_cance_121c0049.jpg';
import watchImg from '@assets/stock_images/smart_fitness_watch__8d5ac10d.jpg';
import sneakersImg from '@assets/stock_images/running_sneakers_col_d64c1e70.jpg';
import monitorImg from '@assets/stock_images/4k_computer_monitor__26f0bc22.jpg';

export interface PricePoint {
  store: string;
  price: number;
  url: string;
  logo?: string;
  inStock: boolean;
  shipping?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  prices: PricePoint[];
}

export const products: Product[] = [
  {
    id: '1',
    name: 'SonicMaster Pro Noise Cancelling Headphones',
    description: 'Experience pure silence with the SonicMaster Pro. Featuring industry-leading active noise cancellation, 30-hour battery life, and premium plush ear cushions for all-day comfort.',
    image: headphoneImg,
    category: 'Audio',
    rating: 4.8,
    reviews: 1240,
    prices: [
      { store: 'Amazon', price: 299.99, url: '#', inStock: true, shipping: 'Free Prime Delivery' },
      { store: 'BestBuy', price: 329.99, url: '#', inStock: true, shipping: 'Free 2-Day Shipping' },
      { store: 'Walmart', price: 289.00, url: '#', inStock: true, shipping: 'Free Pickup' },
      { store: 'Target', price: 299.99, url: '#', inStock: false, shipping: 'Out of Stock' },
    ]
  },
  {
    id: '2',
    name: 'FitTrack Elite Smart Watch',
    description: 'Your ultimate fitness companion. Tracks heart rate, sleep, stress, and over 100 workout modes. Water-resistant up to 50m and features a stunning AMOLED display.',
    image: watchImg,
    category: 'Wearables',
    rating: 4.6,
    reviews: 850,
    prices: [
      { store: 'Amazon', price: 199.99, url: '#', inStock: true, shipping: 'Free Prime Delivery' },
      { store: 'BestBuy', price: 179.99, url: '#', inStock: true, shipping: 'Free Next-Day Shipping' },
      { store: 'FitTrack Direct', price: 199.00, url: '#', inStock: true, shipping: '$5.99 Shipping' },
    ]
  },
  {
    id: '3',
    name: 'Velocity Runner X1',
    description: 'Designed for marathon runners and casual joggers alike. The Velocity Runner X1 features reactive foam technology for maximum energy return and a breathable mesh upper.',
    image: sneakersImg,
    category: 'Footwear',
    rating: 4.9,
    reviews: 2100,
    prices: [
      { store: 'Zappos', price: 145.00, url: '#', inStock: true, shipping: 'Free Shipping' },
      { store: 'Amazon', price: 139.99, url: '#', inStock: true, shipping: 'Free Prime Delivery' },
      { store: 'FootLocker', price: 150.00, url: '#', inStock: true, shipping: 'Free Pickup' },
      { store: 'Nike', price: 150.00, url: '#', inStock: true, shipping: 'Free Member Shipping' },
    ]
  },
  {
    id: '4',
    name: 'UltraView 32" 4K Monitor',
    description: 'Crystal clear 4K resolution with HDR10 support. Perfect for creatives and gamers, featuring 144Hz refresh rate and 1ms response time.',
    image: monitorImg,
    category: 'Electronics',
    rating: 4.7,
    reviews: 530,
    prices: [
      { store: 'Amazon', price: 449.99, url: '#', inStock: true, shipping: 'Free Prime Delivery' },
      { store: 'Newegg', price: 429.99, url: '#', inStock: true, shipping: '$10.99 Shipping' },
      { store: 'BestBuy', price: 499.99, url: '#', inStock: true, shipping: 'Free Pickup' },
      { store: 'B&H Photo', price: 449.00, url: '#', inStock: true, shipping: 'Free Expedited Shipping' },
    ]
  },
];
