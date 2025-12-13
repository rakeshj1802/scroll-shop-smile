import { products } from '@/data/products';
import { ProductCard } from '@/components/product/ProductCard';

export function TrendingProducts() {
  const trendingProducts = products.slice(0, 6);

  return (
    <section className="py-10 px-4 bg-background">
      <div className="container">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-title text-foreground">
            Trending Now 🔥
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {trendingProducts.map((product, index) => (
            <div 
              key={product.id} 
              className="animate-fade-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
