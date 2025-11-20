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
import earbudsImg from '@assets/stock_images/wireless_earbuds_cha_9edf341b.jpg';
import speakerImg from '@assets/stock_images/bluetooth_portable_s_777d9869.jpg';
import fitnessBandImg from '@assets/stock_images/fitness_tracker_band_c07c3cca.jpg';
import hikingBootsImg from '@assets/stock_images/hiking_boots_leather_9bf9150c.jpg';
import casualSneakersImg from '@assets/stock_images/casual_white_sneaker_d1359ca6.jpg';
import tabletImg from '@assets/stock_images/modern_tablet_comput_59b23481.jpg';
import laptopImg from '@assets/stock_images/ultrabook_laptop_thi_a144757c.jpg';
import mouseImg from '@assets/stock_images/gaming_mouse_rgb_lig_23f1ba80.jpg';
import backpackImg from '@assets/stock_images/modern_backpack_trav_b7d3f65f.jpg';
import airFryerImg from '@assets/stock_images/air_fryer_kitchen_ap_41edb738.jpg';
import vacuumImg from '@assets/stock_images/cordless_vacuum_clea_1288656e.jpg';

import vegImg from '@assets/stock_images/fresh_organic_vegeta_764006ce.jpg';
import chipsImg from '@assets/stock_images/packet_of_potato_chi_d5d0aeb4.jpg';
import cerealImg from '@assets/stock_images/box_of_breakfast_cer_71bc4e32.jpg';
import milkImg from '@assets/stock_images/carton_of_milk_and_d_fc7c57d4.jpg';
import pastaImg from '@assets/stock_images/packet_of_pasta_spag_f7cbee81.jpg';
import breadImg from '@assets/stock_images/loaf_of_fresh_bread_c490cac2.jpg';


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
  onSale?: boolean;
  brand: string;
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
  { id: 'groceries', name: 'Groceries', image: vegImg },
  { id: 'snacks', name: 'Snacks', image: chipsImg },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'SonicMaster Pro Noise Cancelling Headphones',
    description: 'Experience pure silence with the SonicMaster Pro. Featuring industry-leading active noise cancellation, 30-hour battery life, and premium plush ear cushions for all-day comfort.',
    image: headphoneImg,
    category: 'Audio',
    brand: 'SonicMaster',
    rating: 4.8,
    reviews: 1240,
    onSale: true,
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
    brand: 'FitTrack',
    rating: 4.6,
    reviews: 850,
    onSale: false,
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
    brand: 'Velocity',
    rating: 4.9,
    reviews: 2100,
    onSale: true,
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
    brand: 'UltraView',
    rating: 4.7,
    reviews: 530,
    onSale: false,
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
    brand: 'Nexus',
    rating: 4.9,
    reviews: 3400,
    onSale: false,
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
    brand: 'Classic',
    rating: 4.5,
    reviews: 420,
    onSale: true,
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
    brand: 'BaristaPro',
    rating: 4.7,
    reviews: 890,
    onSale: false,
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
    brand: 'Oculus',
    rating: 4.6,
    reviews: 1500,
    onSale: true,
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
    brand: 'SunSeeker',
    rating: 4.4,
    reviews: 310,
    onSale: false,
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
    brand: 'PowerBlend',
    rating: 4.3,
    reviews: 670,
    onSale: true,
    prices: [
      { store: 'Target', price: 99.99, url: '#', inStock: true, shipping: 'Free Pickup' },
      { store: 'Walmart', price: 89.00, url: '#', inStock: true, shipping: 'Free Shipping' },
      { store: 'Amazon', price: 94.99, url: '#', inStock: true, shipping: 'Free Prime Delivery' },
    ]
  },
  {
    id: '11',
    name: 'AirBuds Lite',
    description: 'Compact and powerful wireless earbuds with 24h battery life.',
    image: earbudsImg,
    category: 'Audio',
    brand: 'SoundCore',
    rating: 4.2,
    reviews: 450,
    onSale: true,
    prices: [
      { store: 'Amazon', price: 49.99, url: '#', inStock: true, shipping: 'Free Prime' },
      { store: 'Target', price: 59.99, url: '#', inStock: true, shipping: 'Free Pickup' },
    ]
  },
  {
    id: '12',
    name: 'BoomBox Mini',
    description: 'Waterproof portable bluetooth speaker for outdoor adventures.',
    image: speakerImg,
    category: 'Audio',
    brand: 'JBL',
    rating: 4.7,
    reviews: 2300,
    onSale: false,
    prices: [
      { store: 'Amazon', price: 129.95, url: '#', inStock: true, shipping: 'Free Prime' },
      { store: 'BestBuy', price: 129.99, url: '#', inStock: true, shipping: 'Free Pickup' },
    ]
  },
  {
    id: '13',
    name: 'ActiveBand 4',
    description: 'Slim fitness tracker with heart rate monitoring and sleep tracking.',
    image: fitnessBandImg,
    category: 'Wearables',
    brand: 'FitBit',
    rating: 4.4,
    reviews: 1100,
    onSale: true,
    prices: [
      { store: 'Amazon', price: 89.95, url: '#', inStock: true, shipping: 'Free Prime' },
      { store: 'Walmart', price: 79.00, url: '#', inStock: true, shipping: 'Free Shipping' },
    ]
  },
  {
    id: '14',
    name: 'TrailBlazer Hiking Boots',
    description: 'Rugged leather hiking boots for serious outdoor enthusiasts.',
    image: hikingBootsImg,
    category: 'Footwear',
    brand: 'Timberland',
    rating: 4.8,
    reviews: 560,
    onSale: false,
    prices: [
      { store: 'Zappos', price: 160.00, url: '#', inStock: true, shipping: 'Free Shipping' },
      { store: 'REI', price: 160.00, url: '#', inStock: true, shipping: 'Free Pickup' },
    ]
  },
  {
    id: '15',
    name: 'Urban White Sneakers',
    description: 'Minimalist white sneakers that go with everything.',
    image: casualSneakersImg,
    category: 'Footwear',
    brand: 'Adidas',
    rating: 4.5,
    reviews: 3200,
    onSale: true,
    prices: [
      { store: 'Adidas', price: 85.00, url: '#', inStock: true, shipping: 'Free Shipping' },
      { store: 'Amazon', price: 75.00, url: '#', inStock: true, shipping: 'Free Prime' },
    ]
  },
  {
    id: '16',
    name: 'ProTab 12',
    description: 'Powerful tablet for creativity and productivity with included stylus.',
    image: tabletImg,
    category: 'Electronics',
    brand: 'Samsung',
    rating: 4.6,
    reviews: 980,
    onSale: false,
    prices: [
      { store: 'Samsung', price: 649.99, url: '#', inStock: true, shipping: 'Free Shipping' },
      { store: 'BestBuy', price: 599.99, url: '#', inStock: true, shipping: 'Free Pickup' },
    ]
  },
  {
    id: '17',
    name: 'UltraSlim Book',
    description: 'Featherlight ultrabook with all-day battery life.',
    image: laptopImg,
    category: 'Electronics',
    brand: 'Dell',
    rating: 4.7,
    reviews: 450,
    onSale: true,
    prices: [
      { store: 'Dell', price: 1199.00, url: '#', inStock: true, shipping: 'Free Shipping' },
      { store: 'Amazon', price: 1099.00, url: '#', inStock: true, shipping: 'Free Prime' },
    ]
  },
  {
    id: '18',
    name: 'RGB Pro Mouse',
    description: 'Precision gaming mouse with customizable RGB lighting.',
    image: mouseImg,
    category: 'Gaming',
    brand: 'Razer',
    rating: 4.8,
    reviews: 5600,
    onSale: true,
    prices: [
      { store: 'Amazon', price: 59.99, url: '#', inStock: true, shipping: 'Free Prime' },
      { store: 'BestBuy', price: 64.99, url: '#', inStock: true, shipping: 'Free Pickup' },
    ]
  },
  {
    id: '19',
    name: 'City Commuter Backpack',
    description: 'Stylish and durable backpack with laptop compartment.',
    image: backpackImg,
    category: 'Fashion',
    brand: 'Herschel',
    rating: 4.6,
    reviews: 890,
    onSale: false,
    prices: [
      { store: 'Amazon', price: 79.99, url: '#', inStock: true, shipping: 'Free Prime' },
      { store: 'Nordstrom', price: 85.00, url: '#', inStock: true, shipping: 'Free Shipping' },
    ]
  },
  {
    id: '20',
    name: 'CrispAir Fryer',
    description: 'Cook healthier meals with 90% less oil.',
    image: airFryerImg,
    category: 'Home',
    brand: 'Ninja',
    rating: 4.8,
    reviews: 4500,
    onSale: true,
    prices: [
      { store: 'Target', price: 119.99, url: '#', inStock: true, shipping: 'Free Pickup' },
      { store: 'Amazon', price: 99.99, url: '#', inStock: true, shipping: 'Free Prime' },
    ]
  },
  {
    id: '21',
    name: 'Cordless Vac X',
    description: 'Powerful suction in a lightweight cordless design.',
    image: vacuumImg,
    category: 'Home',
    brand: 'Dyson',
    rating: 4.7,
    reviews: 1200,
    onSale: false,
    prices: [
      { store: 'Dyson', price: 399.99, url: '#', inStock: true, shipping: 'Free Shipping' },
      { store: 'BestBuy', price: 399.99, url: '#', inStock: true, shipping: 'Free Pickup' },
    ]
  },
  {
    id: '22',
    name: 'Organic Vegetable Basket',
    description: 'Fresh seasonal vegetables delivered straight from the farm.',
    image: vegImg,
    category: 'Groceries',
    brand: 'FarmFresh',
    rating: 4.9,
    reviews: 320,
    onSale: true,
    prices: [
      { store: 'Whole Foods', price: 45.00, url: '#', inStock: true, shipping: 'Free Delivery' },
      { store: 'Walmart', price: 35.00, url: '#', inStock: true, shipping: '$5.99 Delivery' },
    ]
  },
  {
    id: '23',
    name: 'Classic Potato Chips',
    description: 'Crispy, salty, and delicious potato chips for snacking.',
    image: chipsImg,
    category: 'Snacks',
    brand: 'Lays',
    rating: 4.5,
    reviews: 1500,
    onSale: false,
    prices: [
      { store: 'Target', price: 4.99, url: '#', inStock: true, shipping: 'Pickup' },
      { store: 'Amazon', price: 4.50, url: '#', inStock: true, shipping: 'Prime' },
    ]
  },
  {
    id: '24',
    name: 'Honey Nut Breakfast Cereal',
    description: 'Start your day with a healthy and sweet breakfast cereal.',
    image: cerealImg,
    category: 'Groceries',
    brand: 'Kelloggs',
    rating: 4.6,
    reviews: 890,
    onSale: true,
    prices: [
      { store: 'Walmart', price: 5.49, url: '#', inStock: true, shipping: 'Pickup' },
      { store: 'Amazon', price: 5.29, url: '#', inStock: true, shipping: 'Prime' },
    ]
  },
  {
    id: '25',
    name: 'Farm Fresh Milk (1 Gallon)',
    description: 'Rich and creamy whole milk from grass-fed cows.',
    image: milkImg,
    category: 'Groceries',
    brand: 'Organic Valley',
    rating: 4.8,
    reviews: 560,
    onSale: false,
    prices: [
      { store: 'Whole Foods', price: 6.99, url: '#', inStock: true, shipping: 'Pickup' },
      { store: 'Target', price: 5.99, url: '#', inStock: true, shipping: 'Pickup' },
    ]
  },
  {
    id: '26',
    name: 'Italian Spaghetti Pasta',
    description: 'Authentic durum wheat semolina pasta for perfect al dente texture.',
    image: pastaImg,
    category: 'Groceries',
    brand: 'Barilla',
    rating: 4.7,
    reviews: 2100,
    onSale: true,
    prices: [
      { store: 'Amazon', price: 2.50, url: '#', inStock: true, shipping: 'Prime' },
      { store: 'Walmart', price: 2.29, url: '#', inStock: true, shipping: 'Pickup' },
    ]
  },
  {
    id: '27',
    name: 'Artisan Sourdough Bread',
    description: 'Freshly baked sourdough bread with a crispy crust and soft center.',
    image: breadImg,
    category: 'Groceries',
    brand: 'Local Bakery',
    rating: 4.9,
    reviews: 430,
    onSale: false,
    prices: [
      { store: 'Whole Foods', price: 7.99, url: '#', inStock: true, shipping: 'Pickup' },
      { store: 'Trader Joes', price: 5.99, url: '#', inStock: true, shipping: 'Pickup' },
    ]
  }
];
