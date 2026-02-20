import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  const testimonials = [
    {
      name: 'Priya Sharma',
      rating: 5,
      text: 'The A2 cow ghee is absolutely pure! You can taste the difference. My family loves it and we have made it a staple in our kitchen.',
      image: '/assets/generated/testimonial-1.dim_100x100.png',
    },
    {
      name: 'Rajesh Kumar',
      rating: 5,
      text: 'Finally found authentic organic products! The traditional Bilona process makes all the difference. Highly recommended for health-conscious families.',
      image: '/assets/generated/testimonial-2.dim_100x100.png',
    },
    {
      name: 'Anita Patel',
      rating: 5,
      text: 'The honey is raw and unprocessed, just like it should be. Great quality and fast delivery. Will definitely order again!',
      image: '/assets/generated/testimonial-3.dim_100x100.png',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section
      ref={ref}
      className={`py-16 bg-muted/30 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-center mb-12">
          What Our Customers Say
        </h2>

        <div className="max-w-3xl mx-auto relative">
          <div className="bg-card border border-border rounded-lg p-8 md:p-12">
            <div className="flex items-center gap-4 mb-6">
              <img
                src={testimonials[currentIndex].image}
                alt={testimonials[currentIndex].name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h3 className="font-playfair text-xl font-semibold">
                  {testimonials[currentIndex].name}
                </h3>
                <div className="flex gap-1">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-softGold text-softGold" />
                  ))}
                </div>
              </div>
            </div>
            <p className="font-poppins text-lg text-muted-foreground leading-relaxed">
              "{testimonials[currentIndex].text}"
            </p>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 p-3 bg-background border border-border rounded-full hover:bg-muted transition-colors shadow-lg"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 p-3 bg-background border border-border rounded-full hover:bg-muted transition-colors shadow-lg"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex ? 'bg-forestGreen w-8' : 'bg-muted-foreground/30'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
