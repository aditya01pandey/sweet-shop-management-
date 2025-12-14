import { Sweet } from './types';

export const INITIAL_SWEETS: Sweet[] = [
  {
    id: '1',
    name: 'Rainbow Lollipops',
    description: 'Swirly, fruity, and fun! These giant lollipops are a classic treat.',
    category: 'Hard Candy',
    price: 2.50,
    quantity: 50,
    imageUrl: 'https://picsum.photos/400/300?random=1'
  },
  {
    id: '2',
    name: 'Dark Chocolate Truffles',
    description: 'Rich, creamy dark chocolate ganache dusted with cocoa powder.',
    category: 'Chocolate',
    price: 12.00,
    quantity: 20,
    imageUrl: 'https://picsum.photos/400/300?random=2'
  },
  {
    id: '3',
    name: 'Gummy Bears',
    description: 'Chewy, colorful bears in assorted fruit flavors.',
    category: 'Gummies',
    price: 4.00,
    quantity: 100,
    imageUrl: 'https://picsum.photos/400/300?random=3'
  },
  {
    id: '4',
    name: 'Sour Worms',
    description: 'Tangy and tart worms that make your mouth pucker!',
    category: 'Gummies',
    price: 3.50,
    quantity: 0, // Out of stock example
    imageUrl: 'https://picsum.photos/400/300?random=4'
  },
  {
    id: '5',
    name: 'Peanut Brittle',
    description: 'Crunchy, caramelized sugar loaded with roasted peanuts.',
    category: 'Traditional',
    price: 8.50,
    quantity: 15,
    imageUrl: 'https://picsum.photos/400/300?random=5'
  }
];

export const CATEGORIES = ['All', 'Chocolate', 'Gummies', 'Hard Candy', 'Traditional', 'Baked Goods'];
