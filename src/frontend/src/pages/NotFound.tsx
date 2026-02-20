import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Search } from 'lucide-react';
import { useGetFeaturedProducts } from '../hooks/useQueries';
import ProductCard from '../components/ProductCard';
import { IMAGES } from '../utils/imageAssets';

export default function NotFound() {
  const [searchQuery, setSearchQuery] = useState('');
  const [gameComplete, setGameComplete] = useState(false);
  const [foundIngredients, setFoundIngredients] = useState<string[]>([]);
  const navigate = useNavigate();
  const { data: featuredProducts = [] } = useGetFeaturedProducts();

  const ingredients = ['🥛', '🍯', '🌾', '🌿'];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate({ to: '/shop', search: { q: searchQuery } });
    }
  };

  const handleIngredientClick = (ingredient: string) => {
    if (!foundIngredients.includes(ingredient)) {
      const newFound = [...foundIngredients, ingredient];
      setFoundIngredients(newFound);
      if (newFound.length === ingredients.length) {
        setGameComplete(true);
      }
    }
  };

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 404 Message */}
        <div className="text-center mb-12">
          <img
            src={IMAGES.cow404}
            alt="Lost cow"
            className="w-64 h-64 mx-auto mb-8 object-contain"
          />
          <h1 className="font-playfair text-6xl md:text-8xl font-bold mb-4">404</h1>
          <h2 className="font-playfair text-3xl md:text-4xl font-semibold mb-4">
            Oops! This page got lost in the village
          </h2>
          <p className="font-poppins text-lg text-muted-foreground mb-8">
            Even our cow couldn't find this page. Let's help you get back on track!
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-md mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-forestGreen font-poppins"
              />
            </div>
          </form>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => navigate({ to: '/' })}
              className="px-6 py-3 bg-forestGreen text-cream font-poppins font-medium rounded-lg hover:bg-brown transition-all hover:scale-105"
            >
              Go Home
            </button>
            <button
              onClick={() => navigate({ to: '/shop' })}
              className="px-6 py-3 bg-muted text-foreground font-poppins font-medium rounded-lg hover:bg-muted/80 transition-all hover:scale-105"
            >
              Browse Shop
            </button>
          </div>
        </div>

        {/* Mini Game */}
        <div className="max-w-2xl mx-auto mb-12 bg-card border border-border rounded-lg p-8">
          <h3 className="font-playfair text-2xl font-semibold text-center mb-4">
            Find the Ingredients!
          </h3>
          <p className="font-poppins text-center text-muted-foreground mb-6">
            Click on all the organic ingredients to unlock a special discount code
          </p>

          <div className="grid grid-cols-4 gap-4 mb-6">
            {ingredients.map((ingredient, index) => (
              <button
                key={index}
                onClick={() => handleIngredientClick(ingredient)}
                className={`text-6xl p-6 rounded-lg transition-all ${
                  foundIngredients.includes(ingredient)
                    ? 'bg-green-100 dark:bg-green-900/20 scale-110'
                    : 'bg-muted hover:bg-muted/80 hover:scale-105'
                }`}
              >
                {ingredient}
              </button>
            ))}
          </div>

          {gameComplete && (
            <div className="bg-softGold/20 border-2 border-softGold rounded-lg p-6 text-center">
              <p className="font-playfair text-2xl font-semibold mb-2">🎉 Congratulations!</p>
              <p className="font-poppins text-lg mb-2">
                You found all the ingredients! Use code:
              </p>
              <p className="font-mono text-2xl font-bold text-forestGreen">ORGANIC10</p>
              <p className="font-poppins text-sm text-muted-foreground mt-2">
                for 10% off your next order
              </p>
            </div>
          )}
        </div>

        {/* Popular Products */}
        {featuredProducts.length > 0 && (
          <div>
            <h3 className="font-playfair text-3xl font-semibold text-center mb-8">
              Popular Products
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.slice(0, 4).map((product) => (
                <ProductCard key={Number(product.id)} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
