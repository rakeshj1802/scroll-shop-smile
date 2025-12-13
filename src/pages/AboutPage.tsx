import { Layout } from '@/components/layout/Layout';
import { Shield, Heart, Truck } from 'lucide-react';

const AboutPage = () => {
  return (
    <Layout>
      <section className="py-10 px-4 bg-background">
        <div className="container max-w-2xl">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
            About TrendyFinds
          </h1>

          <div className="prose prose-gray">
            <p className="text-lg text-muted-foreground mb-6">
              We're a simple online store that brings you trending products you've seen on social media. 
              No fancy claims - just useful items, fair prices, and honest delivery.
            </p>

            <div className="grid gap-6 my-8">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">We Keep It Simple</h3>
                  <p className="text-muted-foreground">
                    No complicated processes. See something you like, add to cart, checkout. That's it.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Truck className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Honest Delivery</h3>
                  <p className="text-muted-foreground">
                    We give you real delivery estimates. Most orders arrive within 5-10 business days.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Easy Returns</h3>
                  <p className="text-muted-foreground">
                    Not happy with your purchase? We've got a simple 7-day return policy.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-muted-foreground">
              We started this store because we saw cool products online and thought - 
              "why isn't there a simple place to buy these?" So we made one.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;
