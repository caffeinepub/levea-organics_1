import { IMAGES } from '../utils/imageAssets';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function About() {
  const [ref1, isVisible1] = useIntersectionObserver({ threshold: 0.1 });
  const [ref2, isVisible2] = useIntersectionObserver({ threshold: 0.1 });
  const [ref3, isVisible3] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="relative h-[400px] overflow-hidden">
        <img
          src={IMAGES.villageScene}
          alt="Village landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30 flex items-center justify-center">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white text-center">
            Our Story
          </h1>
        </div>
      </section>

      {/* Brand Story */}
      <section
        ref={ref1}
        className={`container mx-auto px-4 sm:px-6 lg:px-8 py-16 transition-all duration-1000 ${
          isVisible1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-6">
            Rooted in Tradition
          </h2>
          <p className="font-poppins text-lg text-muted-foreground leading-relaxed mb-6">
            Levea Organics was born from a deep respect for traditional village practices and a
            commitment to bringing pure, organic products to modern homes. Our journey began in the
            heart of rural India, where generations have perfected the art of creating wholesome,
            natural products.
          </p>
          <p className="font-poppins text-lg text-muted-foreground leading-relaxed">
            Every product we offer is crafted using time-honored methods, from our hand-churned A2
            cow ghee made using the traditional Bilona process to our raw organic honey collected
            from wild beehives. We work directly with village farmers and artisans, ensuring fair
            practices and preserving ancient wisdom.
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section
        ref={ref2}
        className={`bg-muted py-16 transition-all duration-1000 ${
          isVisible2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
            <p className="font-poppins text-xl text-muted-foreground leading-relaxed">
              To reconnect people with the purity of nature by delivering authentic, organic
              products that nourish the body and honor traditional craftsmanship.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        ref={ref3}
        className={`container mx-auto px-4 sm:px-6 lg:px-8 py-16 transition-all duration-1000 ${
          isVisible3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <h2 className="font-playfair text-3xl md:text-4xl font-bold text-center mb-12">
          Our Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-forestGreen rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🌿</span>
            </div>
            <h3 className="font-playfair text-xl font-semibold mb-3">100% Organic</h3>
            <p className="font-poppins text-muted-foreground">
              No chemicals, no preservatives, just pure natural goodness from farm to table.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-forestGreen rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🤝</span>
            </div>
            <h3 className="font-playfair text-xl font-semibold mb-3">Fair Trade</h3>
            <p className="font-poppins text-muted-foreground">
              Supporting village communities with fair prices and sustainable partnerships.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-forestGreen rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🏛️</span>
            </div>
            <h3 className="font-playfair text-xl font-semibold mb-3">Traditional Methods</h3>
            <p className="font-poppins text-muted-foreground">
              Preserving ancient techniques that have stood the test of time for centuries.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
