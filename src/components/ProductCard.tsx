import { Heart, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Product } from '@/hooks/useProducts';

interface ProductCardProps {
  product: Product;
  onToggleWishlist: (productId: string) => void;
  isWishlisted?: boolean;
}

const ProductCard = ({ product, onToggleWishlist, isWishlisted = false }: ProductCardProps) => {
  return (
    <div className="card-product group">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Badges - Artistic only */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.best_seller && (
            <Badge className="bg-gold/90 text-foreground font-playfair tracking-wide">
              Masterpiece
            </Badge>
          )}
        </div>

        {/* Favorite Button */}
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-4 right-4 bg-background/50 backdrop-blur-sm hover:bg-background/80 hover-lift rounded-full"
          onClick={() => onToggleWishlist(product.id)}
        >
          <Heart
            className={`h-4 w-4 ${isWishlisted ? 'fill-primary text-primary' : 'text-foreground'}`}
          />
        </Button>

        {/* View Detail Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center pointer-events-none">
          <div className="bg-background/90 backdrop-blur text-foreground px-4 py-2 rounded-full flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <ZoomIn className="h-4 w-4" />
            <span className="text-sm font-medium">View Detail</span>
          </div>
        </div>
      </div>

      <div className="p-6 text-center">
        {/* Category */}
        <div className="mb-3">
          <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
            {product.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-playfair text-xl text-foreground mb-3 leading-tight">
          {product.name}
        </h3>

        {/* Artistic Details */}
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-muted-foreground/80 font-light">
          <span>{product.embroideryType}</span>
          <span>•</span>
          <span>{product.material}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;