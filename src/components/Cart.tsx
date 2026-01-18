import { useState } from 'react';
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CartItem } from '@/hooks/useCart';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number, selectedSize?: string, selectedColor?: string) => void;
  onRemoveItem: (productId: string, selectedSize?: string, selectedColor?: string) => void;
  cartTotal: number;
  onCheckout?: () => void;
}

const Cart = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, cartTotal, onCheckout }: CartProps) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate checkout process
    setTimeout(() => {
      alert('Checkout functionality requires backend integration. Please connect to Supabase to implement payment processing.');
      setIsCheckingOut(false);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      
      {/* Cart Panel */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-background shadow-2xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border p-6">
            <h2 className="text-2xl font-playfair font-bold text-foreground">
              Shopping Cart
            </h2>
            <Button variant="ghost" size="sm" onClick={onClose} className="hover-lift">
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {cartItems.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
                <h3 className="text-lg font-playfair font-semibold mb-2">Your cart is empty</h3>
                <p className="text-muted-foreground mb-6">Add some beautiful embroidered pieces to get started</p>
                <Button onClick={onClose} className="btn-hero">
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="card-elegant p-4">
                    <div className="flex gap-4">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-playfair font-semibold text-foreground line-clamp-2 mb-1">
                          {item.name}
                        </h3>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary" className="text-xs">
                            {item.selectedSize}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {item.selectedColor}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-foreground">
                            {formatPrice(item.price)}
                          </span>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1, item.selectedSize, item.selectedColor)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1, item.selectedSize, item.selectedColor)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => onRemoveItem(item.id, item.selectedSize, item.selectedColor)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="border-t border-border p-6 space-y-4">
              {/* Subtotal */}
              <div className="flex justify-between items-center text-lg">
                <span className="font-medium">Subtotal:</span>
                <span className="font-bold text-foreground">{formatPrice(cartTotal)}</span>
              </div>

              {/* Shipping */}
              <div className="flex justify-between items-center text-sm text-muted-foreground">
                <span>Shipping:</span>
                <span className="text-gold font-medium">
                  {cartTotal >= 2999 ? 'FREE' : '₹150'}
                </span>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center text-xl font-bold pt-4 border-t border-border">
                <span>Total:</span>
                <span className="text-foreground">
                  {formatPrice(cartTotal + (cartTotal >= 2999 ? 0 : 150))}
                </span>
              </div>

              {/* Checkout Button */}
              <Button 
                className="w-full btn-hero text-lg py-4 mt-4"
                onClick={onCheckout || handleCheckout}
                disabled={isCheckingOut}
              >
                {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Secure checkout with 256-bit SSL encryption
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;