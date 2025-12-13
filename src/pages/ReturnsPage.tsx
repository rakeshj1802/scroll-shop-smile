import { Layout } from '@/components/layout/Layout';
import { RefreshCw, CheckCircle, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const ReturnsPage = () => {
  return (
    <Layout>
      <section className="py-10 px-4 bg-background">
        <div className="container max-w-2xl">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
            Return & Refund Policy
          </h1>

          <div className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <RefreshCw className="w-6 h-6 text-primary" />
                <h2 className="text-lg font-semibold text-foreground">7-Day Return Policy</h2>
              </div>
              <p className="text-muted-foreground">
                Not happy with your purchase? You can request a return within <strong>7 days</strong> of receiving your order. 
                The product must be unused and in its original packaging.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="w-6 h-6 text-success" />
                <h2 className="text-lg font-semibold text-foreground">Eligible for Return</h2>
              </div>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Unused products in original packaging</li>
                <li>• Damaged or defective items (with photos)</li>
                <li>• Wrong product received</li>
                <li>• Products that don't match the description</li>
              </ul>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <XCircle className="w-6 h-6 text-destructive" />
                <h2 className="text-lg font-semibold text-foreground">Not Eligible for Return</h2>
              </div>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Products used or damaged by customer</li>
                <li>• Products without original packaging</li>
                <li>• Requests made after 7 days</li>
              </ul>
            </div>

            <div className="bg-secondary rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-2">How to Request a Return</h3>
              <ol className="space-y-2 text-muted-foreground list-decimal list-inside">
                <li>Email us at <a href="mailto:support@trendyfinds.com" className="text-primary">support@trendyfinds.com</a></li>
                <li>Include your order number and reason for return</li>
                <li>Attach photos if the product is damaged</li>
                <li>We'll respond within 24-48 hours with return instructions</li>
              </ol>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-2">Refund Process</h3>
              <p className="text-muted-foreground">
                Once we receive and inspect the returned item, we'll process your refund within <strong>5-7 business days</strong>. 
                Refunds will be credited to your original payment method.
              </p>
            </div>

            <p className="text-center text-muted-foreground">
              Have questions? <Link to="/contact" className="text-primary underline">Contact us</Link>
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ReturnsPage;
