import { Layout } from '@/components/layout/Layout';

const PrivacyPage = () => {
  return (
    <Layout>
      <section className="py-10 px-4 bg-background">
        <div className="container max-w-2xl">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
            Privacy Policy
          </h1>

          <div className="prose prose-gray max-w-none space-y-6">
            <p className="text-muted-foreground">
              Last updated: January 2024
            </p>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">Information We Collect</h2>
              <p className="text-muted-foreground">
                When you make a purchase, we collect information necessary to process your order, including:
              </p>
              <ul className="list-disc list-inside text-muted-foreground mt-2 space-y-1">
                <li>Name and contact information</li>
                <li>Shipping address</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Payment information (processed securely through payment providers)</li>
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">How We Use Your Information</h2>
              <p className="text-muted-foreground">We use your information to:</p>
              <ul className="list-disc list-inside text-muted-foreground mt-2 space-y-1">
                <li>Process and fulfill your orders</li>
                <li>Send order confirmations and shipping updates</li>
                <li>Respond to your inquiries</li>
                <li>Improve our services</li>
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">Information Sharing</h2>
              <p className="text-muted-foreground">
                We do not sell your personal information. We only share your information with:
              </p>
              <ul className="list-disc list-inside text-muted-foreground mt-2 space-y-1">
                <li>Shipping partners (to deliver your order)</li>
                <li>Payment processors (to process transactions)</li>
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">Data Security</h2>
              <p className="text-muted-foreground">
                We implement industry-standard security measures to protect your personal information. 
                All payment transactions are encrypted and processed through secure payment gateways.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">Contact Us</h2>
              <p className="text-muted-foreground">
                If you have questions about this Privacy Policy, please contact us at{' '}
                <a href="mailto:support@trendyfinds.com" className="text-primary">support@trendyfinds.com</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPage;
