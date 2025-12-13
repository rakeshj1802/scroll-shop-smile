import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';

const CartPage = () => {
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container py-20 text-center px-4">
          <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold text-foreground mb-2">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-6">Add some trending products to get started!</p>
          <Button asChild variant="cta" size="lg">
            <Link to="/collections">Start Shopping</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-6 px-4 bg-background">
        <div className="container">
          <h1 className="text-2xl font-bold text-foreground mb-6">
            Your Cart ({totalItems} {totalItems === 1 ? 'item' : 'items'})
          </h1>

          <div className="space-y-4 mb-6">
            {items.map(item => (
              <div 
                key={item.id}
                className="flex gap-4 bg-card border border-border rounded-xl p-4"
              >
                <div className="w-20 h-20 bg-secondary rounded-lg overflow-hidden flex-shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground truncate">{item.name}</h3>
                  <p className="text-lg font-bold text-foreground mt-1">₹{item.price}</p>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-border rounded-lg">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-secondary transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-3 font-semibold text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-secondary transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-card border border-border rounded-xl p-4 space-y-3">
            <h2 className="font-semibold text-foreground">Order Summary</h2>
            
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>₹{totalPrice}</span>
            </div>
            
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span className="text-success">FREE</span>
            </div>

            <div className="border-t border-border pt-3 flex justify-between">
              <span className="font-semibold text-foreground">Total</span>
              <span className="text-xl font-bold text-foreground">₹{totalPrice}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Checkout Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 z-50 shadow-xl">
        <div className="container">
          <Button variant="cta" size="lg" className="w-full">
            Proceed to Checkout
          </Button>
          <p className="text-center text-xs text-muted-foreground mt-2">
            🔒 Secure checkout • Multiple payment options
          </p>
        </div>
      </div>

      {/* Spacer */}
      <div className="h-28" />
    </Layout>
  );
};

export default CartPage;
