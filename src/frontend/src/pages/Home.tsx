import HeroSection from '../components/HeroSection';
import TrustBadges from '../components/TrustBadges';
import FeaturedProducts from '../components/FeaturedProducts';
import BilonaProcess from '../components/BilonaProcess';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import InstagramGallery from '../components/InstagramGallery';
import Newsletter from '../components/Newsletter';
import FAQ from '../components/FAQ';

export default function Home() {
  return (
    <div className="pt-20">
      <HeroSection />
      <TrustBadges />
      <FeaturedProducts />
      <BilonaProcess />
      <WhyChooseUs />
      <Testimonials />
      <InstagramGallery />
      <Newsletter />
      <FAQ />
    </div>
  );
}
