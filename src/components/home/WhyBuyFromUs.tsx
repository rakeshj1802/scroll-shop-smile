import { TrendingUp, DollarSign, Truck } from 'lucide-react';

const reasons = [
  {
    icon: TrendingUp,
    title: 'Video-Tested Products',
    description: 'We only sell products that perform well and get real engagement.'
  },
  {
    icon: DollarSign,
    title: 'Simple Pricing',
    description: 'No hidden fees. What you see is what you pay.'
  },
  {
    icon: Truck,
    title: 'Clear Delivery Info',
    description: 'Honest delivery times. Track your order easily.'
  },
];

export function WhyBuyFromUs() {
  return (
    <section className="py-10 px-4 bg-secondary">
      <div className="container">
        <h2 className="text-title text-center text-foreground mb-8">
          Why People Buy From Us
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl p-6 border border-border animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <reason.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground text-lg mb-2">
                {reason.title}
              </h3>
              <p className="text-muted-foreground">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
