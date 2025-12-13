import { Product } from '@/types/product';
import productMiniFan from '@/assets/product-mini-fan.jpg';
import productLedMirror from '@/assets/product-led-mirror.jpg';
import productCableOrganizer from '@/assets/product-cable-organizer.jpg';
import productPhoneStand from '@/assets/product-phone-stand.jpg';
import productSpatulaSet from '@/assets/product-spatula-set.jpg';
import productWaterBottle from '@/assets/product-water-bottle.jpg';

export const products: Product[] = [
  {
    id: '1',
    name: 'Portable Mini Fan',
    description: 'Stay cool anywhere with this compact, rechargeable mini fan. Perfect for summer days.',
    price: 299,
    originalPrice: 599,
    image: productMiniFan,
    category: 'Electronics',
    inStock: true,
    badge: 'Trending',
    benefits: [
      'USB rechargeable - lasts 6+ hours',
      'Ultra quiet motor',
      '3 speed settings',
      'Lightweight & portable'
    ],
    includes: [
      '1x Mini Fan',
      '1x USB Charging Cable',
      '1x User Manual'
    ],
    howToUse: [
      'Charge fully before first use (2 hours)',
      'Press button to turn on/change speed',
      'Hold button 3 seconds to turn off'
    ]
  },
  {
    id: '2',
    name: 'LED Makeup Mirror',
    description: 'Professional lighting for perfect makeup application. Touch controls, adjustable brightness.',
    price: 449,
    originalPrice: 899,
    image: productLedMirror,
    category: 'Beauty',
    inStock: true,
    badge: 'Best Seller',
    benefits: [
      'Natural daylight LED lighting',
      'Touch dimmer control',
      '180° rotation stand',
      'Battery or USB powered'
    ],
    includes: [
      '1x LED Mirror',
      '1x Stand',
      '1x USB Cable',
      '4x AAA Batteries (optional)'
    ],
    howToUse: [
      'Place on flat surface',
      'Touch sensor to adjust brightness',
      'Rotate to desired angle'
    ]
  },
  {
    id: '3',
    name: 'Cable Organizer Set',
    description: 'Keep your cables neat and tangle-free. Includes 10 reusable cable clips.',
    price: 149,
    originalPrice: 299,
    image: productCableOrganizer,
    category: 'Home',
    inStock: true,
    benefits: [
      'Strong adhesive backing',
      'Reusable & adjustable',
      'Works with all cable sizes',
      'Clean, minimal look'
    ],
    includes: [
      '10x Cable Clips (assorted sizes)',
      '5x Cable Ties'
    ],
    howToUse: [
      'Clean surface before applying',
      'Peel backing and stick',
      'Route cables through clip'
    ]
  },
  {
    id: '4',
    name: 'Phone Stand Holder',
    description: 'Adjustable phone stand for hands-free viewing. Perfect for videos and calls.',
    price: 199,
    originalPrice: 399,
    image: productPhoneStand,
    category: 'Electronics',
    inStock: true,
    badge: 'Hot Deal',
    benefits: [
      'Fits all phone sizes',
      'Adjustable viewing angle',
      'Foldable for travel',
      'Non-slip base'
    ],
    includes: [
      '1x Foldable Phone Stand'
    ],
    howToUse: [
      'Unfold the stand',
      'Adjust angle as needed',
      'Place phone in holder'
    ]
  },
  {
    id: '5',
    name: 'Silicone Kitchen Spatula Set',
    description: 'Heat-resistant spatulas for all your cooking needs. Safe for non-stick pans.',
    price: 249,
    originalPrice: 449,
    image: productSpatulaSet,
    category: 'Kitchen',
    inStock: true,
    benefits: [
      'Heat resistant up to 230°C',
      'Non-scratch for all cookware',
      'Easy grip handles',
      'Dishwasher safe'
    ],
    includes: [
      '3x Silicone Spatulas (S/M/L)',
      '1x Spoon Rest'
    ],
    howToUse: [
      'Use for stirring, flipping, scraping',
      'Hand wash or dishwasher safe',
      'Store in dry place'
    ]
  },
  {
    id: '6',
    name: 'Collapsible Water Bottle',
    description: 'Space-saving water bottle that folds flat when empty. Perfect for travel.',
    price: 349,
    originalPrice: 599,
    image: productWaterBottle,
    category: 'Sports',
    inStock: true,
    badge: 'New',
    benefits: [
      'Folds flat when empty',
      'BPA-free silicone',
      'Leak-proof cap',
      '500ml capacity'
    ],
    includes: [
      '1x Collapsible Bottle',
      '1x Carabiner Clip'
    ],
    howToUse: [
      'Expand by pulling up',
      'Fill with water',
      'Collapse when empty by pushing down'
    ]
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(p => p.category.toLowerCase() === category.toLowerCase());
};

export const categories = [...new Set(products.map(p => p.category))];
