import { Shield, Truck, RefreshCw, Headphones } from 'lucide-react';

const trustItems = [
  { icon: Shield, label: 'Secure Checkout' },
  { icon: Truck, label: 'Fast Delivery' },
  { icon: RefreshCw, label: 'Easy Returns' },
  { icon: Headphones, label: 'Support Available' },
];

export function TrustBadges() {
  return (
    <div className="bg-secondary py-4 border-y border-border">
      <div className="container px-4">
        <div className="flex justify-between md:justify-center md:gap-12 overflow-x-auto">
          {trustItems.map((item, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center gap-1 min-w-[80px] text-center"
            >
              <item.icon className="w-6 h-6 text-success" />
              <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
