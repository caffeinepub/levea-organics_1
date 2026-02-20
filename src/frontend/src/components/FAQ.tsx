import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  const faqs = [
    {
      question: 'What makes your products organic?',
      answer:
        'All our products are made from ingredients sourced from certified organic farms. We use no chemicals, pesticides, or artificial additives in any stage of production.',
    },
    {
      question: 'How is the Bilona ghee different from regular ghee?',
      answer:
        'Bilona ghee is made using the traditional hand-churning method from A2 cow milk. This process preserves nutrients and creates a richer, more authentic flavor compared to commercial ghee.',
    },
    {
      question: 'What is your shipping policy?',
      answer:
        'We offer free shipping on orders above ₹999. Orders are typically delivered within 3-5 business days. We use eco-friendly packaging to ensure products reach you fresh and safe.',
    },
    {
      question: 'Do you offer refunds or returns?',
      answer:
        'Yes, we have a 7-day return policy for unopened products. If you receive a damaged or defective product, please contact us within 48 hours for a full refund or replacement.',
    },
    {
      question: 'Are your products lab tested?',
      answer:
        'Absolutely! All our products undergo rigorous lab testing for purity, quality, and safety. We maintain the highest standards to ensure you receive only the best.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleFAQ(index);
    }
  };

  return (
    <section
      ref={ref}
      className={`py-16 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-card border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors"
                aria-expanded={openIndex === index}
              >
                <h3 className="font-playfair text-lg font-semibold pr-4">{faq.question}</h3>
                <ChevronDown
                  className={`h-5 w-5 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <p className="font-poppins text-muted-foreground p-6 pt-0 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
