import { Link } from '@tanstack/react-router';
import { useGetFeaturedProducts } from '../hooks/useQueries';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import ProductCard from './ProductCard';
import ProductCardSkeleton from './ProductCardSkeleton';

export default function FeaturedProducts() {
  const { data: products = [], isLoading } = useGetFeaturedProducts();
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section
      ref={ref}
      className={`py-16 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-center mb-12">
          Best Sellers
        </h2>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={Number(product.id)} product={product} />
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/shop"
            className="inline-block px-8 py-3 bg-forestGreen text-cream font-poppins font-medium rounded-lg hover:bg-brown transition-all hover:scale-105"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
