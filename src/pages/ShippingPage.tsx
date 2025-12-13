import { Layout } from '@/components/layout/Layout';
import { Truck, Clock, MapPin } from 'lucide-react';

const ShippingPage = () => {
  return (
    <Layout>
      <section className="py-10 px-4 bg-background">
        <div className="container max-w-2xl">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
            Shipping Policy
          </h1>

          <div className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-primary" />
                <h2 className="text-lg font-semibold text-foreground">Processing Time</h2>
              </div>
              <p className="text-muted-foreground">
                Orders are processed within <strong>1-2 business days</strong> after payment confirmation. 
                You'll receive a confirmation email once your order is placed.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Truck className="w-6 h-6 text-primary" />
                <h2 className="text-lg font-semibold text-foreground">Delivery Time</h2>
              </div>
              <p className="text-muted-foreground mb-4">
                Estimated delivery times after dispatch:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>• <strong>Metro cities:</strong> 3-5 business days</li>
                <li>• <strong>Tier 2 cities:</strong> 5-7 business days</li>
                <li>• <strong>Other areas:</strong> 7-10 business days</li>
              </ul>
              <p className="text-sm text-muted-foreground mt-4">
                *Delivery times may vary due to courier delays or unforeseen circumstances.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-6 h-6 text-primary" />
                <h2 className="text-lg font-semibold text-foreground">Tracking Your Order</h2>
              </div>
              <p className="text-muted-foreground">
                Once shipped, you'll receive a tracking number via email/SMS. 
                Use this to track your package on the courier's website. 
                If you don't receive tracking info within 3 days, please contact us.
              </p>
            </div>

            <div className="bg-secondary rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-2">Free Shipping</h3>
              <p className="text-muted-foreground">
                We offer <strong>FREE shipping</strong> on all orders. No minimum purchase required!
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ShippingPage;
