import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { getProductById } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';
import { Shield, Truck, RefreshCw, ChevronDown, ChevronUp, Minus, Plus, ShoppingCart } from 'lucide-react';

const ProductPage = () => {
  const { id } = useParams();
  const product = getProductById(id || '');
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [expandedSections, setExpandedSections] = useState<string[]>(['benefits']);

  if (!product) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <Button asChild>
            <Link to="/collections">Browse Products</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const discount = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100) 
    : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart!`);
  };

  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  return (
    <Layout>
      {/* Above the Fold */}
      <section className="bg-background">
        <div className="container px-4 py-6">
          {/* Product Image */}
          <div className="relative aspect-square bg-secondary rounded-xl overflow-hidden mb-4">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-sm font-bold px-3 py-1 rounded-lg">
                {product.badge}
              </span>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-4">
            <h1 className="text-xl md:text-2xl font-bold text-foreground">
              {product.name}
            </h1>

            <p className="text-muted-foreground">
              {product.description}
            </p>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-foreground">₹{product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-muted-foreground line-through">₹{product.originalPrice}</span>
                  <span className="bg-success text-success-foreground text-sm font-bold px-2 py-1 rounded">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Stock Status */}
            <p className="text-sm text-warning font-medium">
              ⚡ Limited stock available
            </p>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-foreground">Quantity:</span>
              <div className="flex items-center border border-border rounded-lg">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="p-3 hover:bg-secondary transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 font-semibold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="p-3 hover:bg-secondary transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Trust Icons */}
            <div className="flex gap-4 py-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="w-4 h-4 text-success" />
                <span>Secure</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Truck className="w-4 h-4 text-success" />
                <span>Fast Delivery</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <RefreshCw className="w-4 h-4 text-success" />
                <span>Easy Returns</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Below the Fold - Collapsible Sections */}
      <section className="bg-secondary py-6">
        <div className="container px-4 space-y-4">
          {/* Benefits */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <button 
              onClick={() => toggleSection('benefits')}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <span className="font-semibold text-foreground">Why This Product Works</span>
              {expandedSections.includes('benefits') ? <ChevronUp /> : <ChevronDown />}
            </button>
            {expandedSections.includes('benefits') && (
              <div className="px-4 pb-4">
                <ul className="space-y-2">
                  {product.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-success mt-1">✓</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* What You Get */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <button 
              onClick={() => toggleSection('includes')}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <span className="font-semibold text-foreground">What You Get</span>
              {expandedSections.includes('includes') ? <ChevronUp /> : <ChevronDown />}
            </button>
            {expandedSections.includes('includes') && (
              <div className="px-4 pb-4">
                <ul className="space-y-2">
                  {product.includes.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* How to Use */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <button 
              onClick={() => toggleSection('howto')}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <span className="font-semibold text-foreground">How It's Used</span>
              {expandedSections.includes('howto') ? <ChevronUp /> : <ChevronDown />}
            </button>
            {expandedSections.includes('howto') && (
              <div className="px-4 pb-4">
                <ol className="space-y-2">
                  {product.howToUse.map((step, index) => (
                    <li key={index} className="flex items-start gap-3 text-muted-foreground">
                      <span className="bg-primary text-primary-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          {/* Delivery & Returns */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <button 
              onClick={() => toggleSection('delivery')}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <span className="font-semibold text-foreground">Delivery & Returns</span>
              {expandedSections.includes('delivery') ? <ChevronUp /> : <ChevronDown />}
            </button>
            {expandedSections.includes('delivery') && (
              <div className="px-4 pb-4 space-y-3 text-muted-foreground">
                <p><strong>Processing:</strong> Orders ship within 1-2 business days</p>
                <p><strong>Delivery:</strong> 5-10 business days depending on location</p>
                <p><strong>Returns:</strong> 7-day easy return policy. <Link to="/returns" className="text-primary underline">Learn more</Link></p>
              </div>
            )}
          </div>

          {/* FAQ */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <button 
              onClick={() => toggleSection('faq')}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <span className="font-semibold text-foreground">Common Questions</span>
              {expandedSections.includes('faq') ? <ChevronUp /> : <ChevronDown />}
            </button>
            {expandedSections.includes('faq') && (
              <div className="px-4 pb-4 space-y-4">
                <div>
                  <p className="font-medium text-foreground mb-1">Is this same as shown in video?</p>
                  <p className="text-sm text-muted-foreground">Yes! What you see is what you get.</p>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">How long does delivery take?</p>
                  <p className="text-sm text-muted-foreground">Usually 5-10 business days across India.</p>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Can I return if I don't like it?</p>
                  <p className="text-sm text-muted-foreground">Yes, we offer easy 7-day returns.</p>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Is payment secure?</p>
                  <p className="text-sm text-muted-foreground">100% secure. We support UPI, cards, and COD.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Sticky Add to Cart */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 z-50 shadow-xl">
        <div className="container flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Total</p>
            <p className="text-xl font-bold text-foreground">₹{product.price * quantity}</p>
          </div>
          <Button variant="cta" size="lg" onClick={handleAddToCart} className="flex-1 max-w-xs">
            <ShoppingCart className="w-5 h-5" />
            Add to Cart
          </Button>
        </div>
      </div>

      {/* Spacer for sticky button */}
      <div className="h-24" />
    </Layout>
  );
};

export default ProductPage;
