import { useState, useEffect } from 'react';
import { supabase } from '@/contexts/AuthContext';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  material: string;
  sizes: string[];
  colors: string[];
  rating: number;
  reviews: number;
  featured: boolean;
  best_seller: boolean;
  discount: number;
  stock_quantity: number;
  created_at: string;
  updated_at: string;
  embroideryType?: string;
}

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      if (!supabase) {
        // Fallback to mock data if Supabase isn't configured
        const mockProducts: Product[] = [
          {
            id: '1',
            name: 'Royal Zardozi Silk Saree',
            description: 'Exquisite handcrafted saree with intricate golden zardozi embroidery.',
            price: 0,
            image: '/embroidery_saree_royal.png',
            category: 'Heritage Collection',
            material: 'Pure Silk',
            sizes: ['Free Size'],
            colors: ['Royal Red'],
            rating: 5,
            reviews: 0,
            featured: true,
            best_seller: true,
            discount: 0,
            stock_quantity: 1,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            embroideryType: 'Zardozi Handwork'
          },
          {
            id: '2',
            name: 'Floral Symphony Jacket',
            description: 'Modern artistic denim jacket with detailed pastel floral embroidery.',
            price: 0,
            image: '/embroidery_jacket_floral.png',
            category: 'Modern Fusion',
            material: 'Denim',
            sizes: ['M', 'L'],
            colors: ['Blue'],
            rating: 5,
            reviews: 0,
            featured: true,
            best_seller: false,
            discount: 0,
            stock_quantity: 1,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            embroideryType: 'Contemporary Threadwork'
          },
          {
            id: '3',
            name: 'Minimalist Botanical Shirt',
            description: 'Elegant white linen shirt with delicate collar and pocket embroidery.',
            price: 0,
            image: '/embroidery_shirt_minimal.png',
            category: 'Boutique Edit',
            material: 'Fine Linen',
            sizes: ['S', 'M', 'L'],
            colors: ['White'],
            rating: 5,
            reviews: 0,
            featured: true,
            best_seller: false,
            discount: 0,
            stock_quantity: 1,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            embroideryType: 'Fine Needlework'
          },
          {
            id: '4',
            name: 'Bridal Lehenga Detail',
            description: 'Intricate macro detail of a luxury pink and gold bridal lehenga.',
            price: 0,
            image: '/embroidery_lehenga_detail.png',
            category: 'Bridal Couture',
            material: 'Raw Silk',
            sizes: ['Custom'],
            colors: ['Pink', 'Gold'],
            rating: 5,
            reviews: 0,
            featured: false,
            best_seller: true,
            discount: 0,
            stock_quantity: 1,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            embroideryType: 'Aari & Zardozi'
          },
        ];
        setProducts(mockProducts);
        return;
      }

      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return { products, loading, error, refetch: fetchProducts };
};