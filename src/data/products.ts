export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  material: string;
  sizes: string[];
  colors: string[];
  rating: number;
  reviews: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  embroideryType: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Royal Floral Embroidered Saree',
    price: 12999,
    originalPrice: 15999,
    image: '/src/assets/embroidered-saree.jpg',
    category: 'Sarees',
    description: 'Exquisite handcrafted saree with intricate golden floral embroidery on premium silk fabric.',
    material: 'Premium Silk',
    sizes: ['Free Size'],
    colors: ['Blush Pink', 'Deep Red', 'Royal Blue', 'Emerald Green'],
    rating: 4.9,
    reviews: 156,
    isFeatured: true,
    isBestSeller: true,
    embroideryType: 'Zardozi'
  },
  {
    id: '2',
    name: 'Elegant Floral Shirt',
    price: 3499,
    originalPrice: 4299,
    image: '/src/assets/embroidered-shirt.jpg',
    category: 'Shirts',
    description: 'Classic white shirt adorned with delicate mint green and gold floral embroidery.',
    material: 'Cotton Blend',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Cream', 'Light Blue', 'Mint Green'],
    rating: 4.7,
    reviews: 89,
    isFeatured: true,
    isBestSeller: false,
    embroideryType: 'Thread Work'
  },
  {
    id: '3',
    name: 'Premium Embroidered Jacket',
    price: 8999,
    originalPrice: 11999,
    image: '/src/assets/embroidered-jacket.jpg',
    category: 'Jackets',
    description: 'Luxurious beige jacket featuring intricate floral patterns in gold and mint green threads.',
    material: 'Linen Blend',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Beige', 'Ivory', 'Light Grey', 'Sage Green'],
    rating: 4.8,
    reviews: 67,
    isFeatured: true,
    isBestSeller: false,
    embroideryType: 'French Knots'
  },
  {
    id: '4',
    name: 'Artisan Embroidered T-Shirt',
    price: 2299,
    originalPrice: 2899,
    image: '/src/assets/embroidered-shirt.jpg',
    category: 'T-Shirts',
    description: 'Comfortable cotton t-shirt with beautiful handcrafted embroidery on the chest.',
    material: '100% Cotton',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Black', 'Navy Blue', 'Forest Green'],
    rating: 4.6,
    reviews: 234,
    isFeatured: false,
    isBestSeller: true,
    embroideryType: 'Chain Stitch'
  },
  {
    id: '5',
    name: 'Embroidered Palazzo Pants',
    price: 4199,
    originalPrice: 5499,
    image: '/src/assets/embroidered-shirt.jpg',
    category: 'Pants',
    description: 'Flowing palazzo pants with delicate embroidered border in traditional motifs.',
    material: 'Rayon',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'Maroon', 'Olive Green'],
    rating: 4.5,
    reviews: 112,
    isFeatured: false,
    isBestSeller: false,
    embroideryType: 'Mirror Work'
  },
  {
    id: '6',
    name: 'Designer Embroidered Dress',
    price: 6799,
    originalPrice: 8499,
    image: '/src/assets/embroidered-saree.jpg',
    category: 'Dresses',
    description: 'Elegant A-line dress with stunning embroidered neckline and sleeves.',
    material: 'Cotton Silk',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Rose Gold', 'Lavender', 'Champagne', 'Dusty Pink'],
    rating: 4.8,
    reviews: 178,
    isFeatured: false,
    isBestSeller: true,
    embroideryType: 'Cutwork'
  }
];

export const categories = [
  { id: 'shirts', name: 'Shirts', icon: '👔', count: 45 },
  { id: 'sarees', name: 'Sarees', icon: '🥻', count: 89 },
  { id: 'dresses', name: 'Dresses', icon: '👗', count: 67 },
  { id: 'jackets', name: 'Jackets', icon: '🧥', count: 34 },
  { id: 't-shirts', name: 'T-Shirts', icon: '👕', count: 156 },
  { id: 'pants', name: 'Pants', icon: '👖', count: 78 },
  { id: 'custom', name: 'Custom Orders', icon: '✨', count: 0 }
];