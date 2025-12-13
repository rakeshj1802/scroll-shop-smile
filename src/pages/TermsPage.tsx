import { Layout } from '@/components/layout/Layout';

const TermsPage = () => {
  return (
    <Layout>
      <section className="py-10 px-4 bg-background">
        <div className="container max-w-2xl">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
            Terms of Service
          </h1>

          <div className="prose prose-gray max-w-none space-y-6">
            <p className="text-muted-foreground">
              Last updated: January 2024
            </p>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">Agreement to Terms</h2>
              <p className="text-muted-foreground">
                By accessing our website and making purchases, you agree to be bound by these Terms of Service. 
                If you disagree with any part of these terms, please do not use our services.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">Products and Pricing</h2>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>All prices are listed in Indian Rupees (INR)</li>
                <li>Prices are subject to change without notice</li>
                <li>We strive to display accurate product information, but errors may occur</li>
                <li>We reserve the right to cancel orders if pricing errors are discovered</li>
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">Orders and Payment</h2>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Orders are confirmed only after successful payment</li>
                <li>We accept major credit/debit cards, UPI, and COD</li>
                <li>Payment information is processed securely</li>
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">Shipping and Delivery</h2>
              <p className="text-muted-foreground">
                Delivery times are estimates and may vary. We are not responsible for delays caused by 
                shipping carriers or circumstances beyond our control. Please refer to our Shipping Policy 
                for detailed information.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">Returns and Refunds</h2>
              <p className="text-muted-foreground">
                Returns and refunds are subject to our Return Policy. Please review our Return & Refund 
                Policy for eligibility and process details.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">Limitation of Liability</h2>
              <p className="text-muted-foreground">
                We shall not be liable for any indirect, incidental, or consequential damages arising 
                from your use of our services or products.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">Contact</h2>
              <p className="text-muted-foreground">
                For questions about these Terms, contact us at{' '}
                <a href="mailto:support@trendyfinds.com" className="text-primary">support@trendyfinds.com</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TermsPage;
