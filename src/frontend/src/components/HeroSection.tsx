import { Link } from '@tanstack/react-router';
import { useScrollPosition } from '../hooks/useScrollPosition';
import { IMAGES } from '../utils/imageAssets';

export default function HeroSection() {
  const isScrolled = useScrollPosition(0);
  const scrollY = typeof window !== 'undefined' ? window.pageYOffset : 0;
  const parallaxOffset = scrollY * 0.5;

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background with Parallax */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-forestGreen via-forestGreen/90 to-cream"
        style={{ transform: `translateY(${parallaxOffset}px)` }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold text-cream mb-6 leading-tight">
              Pure Organic Goodness from Village to You
            </h1>
            <p className="font-poppins text-xl md:text-2xl text-cream/90 mb-8">
              Traditional methods. Natural ingredients. Authentic taste.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/shop"
                className="px-8 py-4 bg-softGold text-forestGreen font-poppins font-semibold text-lg rounded-lg hover:bg-softGold/90 transition-all hover:scale-105 shadow-lg"
              >
                Shop Now
              </Link>
              <Link
                to="/about"
                className="px-8 py-4 bg-transparent border-2 border-cream text-cream font-poppins font-semibold text-lg rounded-lg hover:bg-cream/10 transition-all hover:scale-105"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex items-center justify-center">
            <img
              src={IMAGES.heroGhee}
              alt="Pure A2 Cow Ghee"
              className="w-full max-w-lg rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
