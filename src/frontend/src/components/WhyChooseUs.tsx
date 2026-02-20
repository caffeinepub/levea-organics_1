import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function WhyChooseUs() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  const features = [
    {
      title: 'Traditional Methods',
      description:
        'We use time-honored techniques passed down through generations, ensuring authentic taste and maximum nutrition.',
      icon: '🏛️',
    },
    {
      title: 'Organic Ingredients',
      description:
        'Every product is made from 100% organic ingredients, free from chemicals, pesticides, and artificial additives.',
      icon: '🌿',
    },
    {
      title: 'Sustainable Practices',
      description:
        'We work directly with village farmers, promoting sustainable agriculture and supporting local communities.',
      icon: '♻️',
    },
  ];

  return (
    <section
      ref={ref}
      className={`py-16 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-center mb-12">
          Why Choose Levea Organics?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-6xl mb-4">{feature.icon}</div>
              <h3 className="font-playfair text-2xl font-semibold mb-3">{feature.title}</h3>
              <p className="font-poppins text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
