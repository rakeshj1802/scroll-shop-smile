import { Layout } from '@/components/layout/Layout';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'How long does delivery take?',
    answer: 'Most orders are delivered within 5-10 business days. Delivery times may vary based on your location. You\'ll receive a tracking number once your order ships.'
  },
  {
    question: 'Is this the same product shown in the video?',
    answer: 'Yes! What you see in our product videos and images is exactly what you\'ll receive. We don\'t use misleading photos.'
  },
  {
    question: 'Can I return my order?',
    answer: 'Yes, we offer a 7-day return policy. If you\'re not satisfied with your purchase, contact us within 7 days of delivery to initiate a return.'
  },
  {
    question: 'Is my payment secure?',
    answer: 'Absolutely! We use industry-standard encryption for all transactions. We support UPI, credit/debit cards, net banking, and cash on delivery.'
  },
  {
    question: 'Do you offer Cash on Delivery (COD)?',
    answer: 'Yes, COD is available for most pin codes across India. You can select COD at checkout if it\'s available for your area.'
  },
  {
    question: 'How can I track my order?',
    answer: 'Once your order ships, you\'ll receive an email/SMS with a tracking link. You can also contact us with your order number for updates.'
  },
  {
    question: 'What if my product arrives damaged?',
    answer: 'Contact us immediately with photos of the damage. We\'ll arrange a replacement or refund at no extra cost to you.'
  },
  {
    question: 'Do you ship internationally?',
    answer: 'Currently, we only ship within India. We\'re working on expanding to more countries soon!'
  }
];

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Layout>
      <section className="py-10 px-4 bg-background">
        <div className="container max-w-2xl">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Frequently Asked Questions
          </h1>
          <p className="text-muted-foreground mb-8">
            Quick answers to common questions
          </p>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-card border border-border rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 text-left"
                >
                  <span className="font-medium text-foreground pr-4">{faq.question}</span>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-4 pb-4">
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default FAQPage;
