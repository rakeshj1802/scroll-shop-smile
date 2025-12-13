import { Play, MousePointer, Package, Truck } from 'lucide-react';

const steps = [
  { icon: Play, title: 'Watch', description: 'See it in action on video' },
  { icon: MousePointer, title: 'Click', description: 'Tap to visit our store' },
  { icon: Package, title: 'Order', description: 'Quick & easy checkout' },
  { icon: Truck, title: 'Delivered', description: 'Right to your doorstep' },
];

export function HowItWorks() {
  return (
    <section className="py-10 px-4 bg-background">
      <div className="container">
        <h2 className="text-title text-center text-foreground mb-8">
          How Ordering Works
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="flex flex-col items-center text-center p-4 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <step.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
