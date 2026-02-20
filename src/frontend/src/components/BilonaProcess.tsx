import { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { IMAGES } from '../utils/imageAssets';

export default function BilonaProcess() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  const steps = [
    {
      image: IMAGES.processMilk,
      title: 'Fresh Milk',
      description: 'Pure A2 milk from indigenous cows',
    },
    {
      image: IMAGES.processCurd,
      title: 'Curd Setting',
      description: 'Natural fermentation in earthen pots',
    },
    {
      image: IMAGES.processButter,
      title: 'Butter Churning',
      description: 'Traditional wooden churner method',
    },
    {
      image: IMAGES.processGhee,
      title: 'Golden Ghee',
      description: 'Slow-cooked to perfection',
    },
  ];

  return (
    <section
      ref={ref}
      className={`py-16 bg-muted/30 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-center mb-4">
          Traditional Bilona Process
        </h2>
        <p className="font-poppins text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Our ghee is made using the ancient Bilona method, preserving nutrients and authentic
          taste
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative"
              onMouseEnter={() => setHoveredStep(index)}
              onMouseLeave={() => setHoveredStep(null)}
            >
              <div
                className={`bg-card border-2 rounded-lg overflow-hidden transition-all duration-300 ${
                  hoveredStep === index
                    ? 'border-forestGreen shadow-xl -translate-y-2'
                    : 'border-border'
                }`}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={step.image}
                    alt={step.title}
                    className={`w-full h-full object-cover transition-transform duration-500 ${
                      hoveredStep === index ? 'scale-110' : 'scale-100'
                    }`}
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-forestGreen text-cream rounded-full flex items-center justify-center font-playfair font-bold">
                      {index + 1}
                    </div>
                    <h3 className="font-playfair text-xl font-semibold">{step.title}</h3>
                  </div>
                  <p
                    className={`font-poppins text-sm text-muted-foreground transition-all duration-300 ${
                      hoveredStep === index ? 'opacity-100' : 'opacity-70'
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Arrow */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-forestGreen text-3xl">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
