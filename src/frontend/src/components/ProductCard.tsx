import { useState } from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../hooks/useWishlist';
import type { Product } from '../backend';
import { IMAGES } from '../utils/imageAssets';

interface ProductCardProps {
  product: Product;
  onQuickView?: () => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [isAdding, setIsAdding] = useState(false);
  const isWishlisted = isInWishlist(Number(product.id));

  const handleAddToCart = async () => {
    setIsAdding(true);
    await addToCart(Number(product.id), 1);
    setTimeout(() => setIsAdding(false), 500);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(Number(product.id));
  };

  return (
    <div
      className="group bg-card border border-border rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer"
      onClick={onQuickView}
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={IMAGES.getProductImage(product.image)}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <button
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-background transition-all hover:scale-110"
          aria-label="Add to wishlist"
        >
          <Heart
            className={`h-5 w-5 transition-colors ${
              isWishlisted ? 'fill-red-500 text-red-500' : 'text-muted-foreground'
            }`}
          />
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-playfair text-xl font-semibold mb-2 line-clamp-1">{product.name}</h3>
        <p className="font-poppins text-sm text-muted-foreground mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="font-playfair text-2xl font-bold text-forestGreen">
            ₹{product.price.toFixed(2)}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAddToCart();
            }}
            disabled={isAdding}
            className="flex items-center gap-2 px-4 py-2 bg-forestGreen text-cream font-poppins font-medium rounded-lg hover:bg-brown transition-all hover:scale-105 disabled:opacity-50"
          >
            <ShoppingCart className="h-4 w-4" />
            {isAdding ? 'Added!' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  );
}
