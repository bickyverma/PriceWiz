import headphoneImg from '@assets/stock_images/wireless_noise_cance_121c0049.jpg';
import watchImg from '@assets/stock_images/smart_fitness_watch__8d5ac10d.jpg';
import sneakersImg from '@assets/stock_images/running_sneakers_col_d64c1e70.jpg';
import monitorImg from '@assets/stock_images/4k_computer_monitor__26f0bc22.jpg';
import consoleImg from '@assets/stock_images/modern_gaming_consol_1f13c822.jpg';
import jacketImg from '@assets/stock_images/denim_jacket_on_hang_58604e34.jpg';
import coffeeImg from '@assets/stock_images/modern_espresso_coff_cac15aa5.jpg';
import vrImg from '@assets/stock_images/vr_headset_virtual_r_613925b8.jpg';
import sunglassesImg from '@assets/stock_images/stylish_sunglasses_s_03845a05.jpg';
import blenderImg from '@assets/stock_images/modern_kitchen_blend_5999ef29.jpg';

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

export const categories = [
  { id: 'audio', name: 'Audio', image: headphoneImg },
  { id: 'wearables', name: 'Wearables', image: watchImg },
  { id: 'footwear', name: 'Footwear', image: sneakersImg },
  { id: 'electronics', name: 'Electronics', image: monitorImg },
  { id: 'gaming', name: 'Gaming', image: consoleImg },
  { id: 'fashion', name: 'Fashion', image: jacketImg },
  { id: 'home', name: 'Home', image: coffeeImg },
];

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
  {
    id: '5',
    name: 'Nexus G5 Gaming Console',
    description: 'Next-gen gaming is here. The Nexus G5 delivers 8K gaming, ray tracing, and ultra-fast load times with its custom SSD. Includes one wireless controller.',
    image: consoleImg,
    category: 'Gaming',
    rating: 4.9,
    reviews: 3400,
    prices: [
      { store: 'GameStop', price: 499.99, url: '#', inStock: true, shipping: 'Free Shipping' },
      { store: 'Amazon', price: 549.99, url: '#', inStock: true, shipping: 'Free Prime Delivery' },
      { store: 'Target', price: 499.99, url: '#', inStock: false, shipping: 'Out of Stock' },
    ]
  },
  {
    id: '6',
    name: 'Classic Denim Jacket',
    description: 'A timeless classic. Made from 100% premium cotton denim with a vintage wash. Features durable metal buttons and four functional pockets.',
    image: jacketImg,
    category: 'Fashion',
    rating: 4.5,
    reviews: 420,
    prices: [
      { store: 'Levi\'s', price: 89.50, url: '#', inStock: true, shipping: 'Free Shipping' },
      { store: 'Macy\'s', price: 69.99, url: '#', inStock: true, shipping: '$8.99 Shipping' },
      { store: 'Nordstrom', price: 89.50, url: '#', inStock: true, shipping: 'Free Shipping' },
    ]
  },
  {
    id: '7',
    name: 'BaristaPro Espresso Machine',
    description: 'Brew café-quality espresso at home. Features a 15-bar pump, built-in grinder, and steam wand for perfect lattes and cappuccinos.',
    image: coffeeImg,
    category: 'Home',
    rating: 4.7,
    reviews: 890,
    prices: [
      { store: 'Amazon', price: 699.95, url: '#', inStock: true, shipping: 'Free Prime Delivery' },
      { store: 'Williams Sonoma', price: 749.95, url: '#', inStock: true, shipping: 'Free Shipping' },
      { store: 'BestBuy', price: 699.99, url: '#', inStock: true, shipping: 'Free Pickup' },
    ]
  },
  {
    id: '8',
    name: 'Oculus Vision VR Headset',
    description: 'Immerse yourself in virtual worlds with the Oculus Vision. Features high-resolution displays, intuitive controllers, and no PC required.',
    image: vrImg,
    category: 'Gaming',
    rating: 4.6,
    reviews: 1500,
    prices: [
      { store: 'Amazon', price: 299.00, url: '#', inStock: true, shipping: 'Free Prime Delivery' },
      { store: 'BestBuy', price: 299.00, url: '#', inStock: true, shipping: 'Free Pickup' },
      { store: 'Meta', price: 299.00, url: '#', inStock: true, shipping: 'Free Shipping' },
    ]
  },
  {
    id: '9',
    name: 'SunSeeker Polarized Sunglasses',
    description: 'Protect your eyes in style. These polarized sunglasses reduce glare and provide 100% UV protection. Lightweight frame for all-day wear.',
    image: sunglassesImg,
    category: 'Fashion',
    rating: 4.4,
    reviews: 310,
    prices: [
      { store: 'Ray-Ban', price: 163.00, url: '#', inStock: true, shipping: 'Free Shipping' },
      { store: 'Sunglass Hut', price: 163.00, url: '#', inStock: true, shipping: 'Free Shipping' },
      { store: 'Amazon', price: 145.00, url: '#', inStock: true, shipping: 'Free Prime Delivery' },
    ]
  },
  {
    id: '10',
    name: 'PowerBlend 5000',
    description: 'Blend anything from smoothies to soups. The PowerBlend 5000 features a high-torque motor and durable stainless steel blades.',
    image: blenderImg,
    category: 'Home',
    rating: 4.3,
    reviews: 670,
    prices: [
      { store: 'Target', price: 99.99, url: '#', inStock: true, shipping: 'Free Pickup' },
      { store: 'Walmart', price: 89.00, url: '#', inStock: true, shipping: 'Free Shipping' },
      { store: 'Amazon', price: 94.99, url: '#', inStock: true, shipping: 'Free Prime Delivery' },
    ]
  },
];
