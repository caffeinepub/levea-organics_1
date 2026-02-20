import { useState } from 'react';
import { X, Plus, Minus, ZoomIn } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { Product } from '../backend';
import { IMAGES } from '../utils/imageAssets';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
}

export default function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(Number(product.id), quantity);
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/60 z-50 animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="bg-background rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto animate-in zoom-in-95 duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sticky top-0 bg-background border-b border-border p-4 flex justify-between items-center z-10">
            <h2 className="font-playfair text-2xl font-semibold">{product.name}</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-full transition-colors"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Image */}
              <div className="relative">
                <div
                  className={`relative overflow-hidden rounded-lg cursor-zoom-in ${
                    isZoomed ? 'cursor-zoom-out' : ''
                  }`}
                  onClick={() => setIsZoomed(!isZoomed)}
                >
                  <img
                    src={IMAGES.getProductImage(product.image)}
                    alt={product.name}
                    className={`w-full transition-transform duration-300 ${
                      isZoomed ? 'scale-150' : 'scale-100'
                    }`}
                  />
                  <div className="absolute bottom-4 right-4 p-2 bg-background/80 backdrop-blur-sm rounded-full">
                    <ZoomIn className="h-5 w-5" />
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-6">
                <div>
                  <p className="font-playfair text-4xl font-bold text-forestGreen mb-2">
                    ₹{product.price.toFixed(2)}
                  </p>
                  <p className="font-poppins text-sm text-muted-foreground">
                    Category: {product.category}
                  </p>
                </div>

                <div>
                  <h3 className="font-playfair text-xl font-semibold mb-2">Description</h3>
                  <p className="font-poppins text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Quantity Selector */}
                <div>
                  <label className="font-poppins font-medium mb-2 block">Quantity</label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 border border-border rounded-lg hover:bg-muted transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-5 w-5" />
                    </button>
                    <span className="font-poppins text-xl font-semibold w-12 text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 border border-border rounded-lg hover:bg-muted transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  className="w-full py-4 bg-forestGreen text-cream font-poppins font-semibold text-lg rounded-lg hover:bg-brown transition-all hover:scale-105"
                >
                  Add to Cart - ₹{(product.price * quantity).toFixed(2)}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
