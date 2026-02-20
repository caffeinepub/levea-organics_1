import { Link } from '@tanstack/react-router';
import { SiFacebook, SiInstagram, SiX } from 'react-icons/si';
import { IMAGES } from '../utils/imageAssets';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(window.location.hostname || 'levea-organics');

  return (
    <footer className="bg-forestGreen text-cream">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <img src={IMAGES.logo} alt="Levea Organics" className="h-12 mb-4" />
            <p className="font-poppins text-sm text-cream/80 max-w-md">
              Premium organic village products crafted with traditional methods and pure ingredients.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="font-poppins text-sm hover:text-softGold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="font-poppins text-sm hover:text-softGold transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/about" className="font-poppins text-sm hover:text-softGold transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="font-poppins text-sm hover:text-softGold transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-playfair text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="tel:+919876543210"
                  className="font-poppins text-sm hover:text-softGold transition-colors"
                >
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@leveaorganics.com"
                  className="font-poppins text-sm hover:text-softGold transition-colors"
                >
                  hello@leveaorganics.com
                </a>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex space-x-4 mt-6">
              <a
                href="https://instagram.com/leveaorganics"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream hover:text-softGold transition-all hover:scale-110"
                aria-label="Instagram"
              >
                <SiInstagram className="h-6 w-6" />
              </a>
              <a
                href="https://facebook.com/leveaorganics"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream hover:text-softGold transition-all hover:scale-110"
                aria-label="Facebook"
              >
                <SiFacebook className="h-6 w-6" />
              </a>
              <a
                href="https://twitter.com/leveaorganics"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream hover:text-softGold transition-all hover:scale-110"
                aria-label="Twitter"
              >
                <SiX className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cream/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="font-poppins text-sm text-cream/80">
            © {currentYear} Levea Organics. All rights reserved.
          </p>
          <p className="font-poppins text-sm text-cream/80">
            Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-softGold hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
