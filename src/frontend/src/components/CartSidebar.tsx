import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { useCart } from '../context/CartContext';
import { useGetProducts } from '../hooks/useQueries';
import { IMAGES } from '../utils/imageAssets';

export default function CartSidebar() {
  const { cart, isOpen, closeCart, updateQuantity, removeFromCart } = useCart();
  const { data: products = [] } = useGetProducts();
  const navigate = useNavigate();

  const cartWithDetails = cart.map((item) => {
    const product = products.find((p) => Number(p.id) === Number(item.productId));
    return { ...item, product };
  });

  const subtotal = cartWithDetails.reduce(
    (sum, item) => sum + item.price * Number(item.quantity),
    0
  );
  const tax = subtotal * 0.05;
  const deliveryFee = 50;
  const total = subtotal + tax + deliveryFee;

  const handleCheckout = () => {
    closeCart();
    navigate({ to: '/checkout' });
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 transition-opacity"
          onClick={closeCart}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-background shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2 className="font-playfair text-2xl font-semibold">Shopping Cart</h2>
            <button
              onClick={closeCart}
              className="p-2 hover:bg-muted rounded-full transition-colors"
              aria-label="Close cart"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <p className="font-poppins text-muted-foreground">Your cart is empty</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cartWithDetails.map((item) => (
                  <div
                    key={Number(item.productId)}
                    className="flex gap-4 p-4 bg-card rounded-lg border border-border"
                  >
                    <img
                      src={IMAGES.getProductImage(item.product?.image || '')}
                      alt={item.product?.name || 'Product'}
                      className="w-20 h-20 object-cover rounded-md"
                    />
                    <div className="flex-1">
                      <h3 className="font-poppins font-medium text-sm mb-1">
                        {item.product?.name}
                      </h3>
                      <p className="font-poppins text-sm text-muted-foreground mb-2">
                        ₹{item.price.toFixed(2)}
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(Number(item.productId), Number(item.quantity) - 1)
                          }
                          className="p-1 hover:bg-muted rounded transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="font-poppins text-sm w-8 text-center">
                          {Number(item.quantity)}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(Number(item.productId), Number(item.quantity) + 1)
                          }
                          className="p-1 hover:bg-muted rounded transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(Number(item.productId))}
                      className="p-2 hover:bg-destructive/10 hover:text-destructive rounded transition-colors self-start"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="border-t border-border p-6 space-y-4">
              <div className="space-y-2 font-poppins text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax (5%)</span>
                  <span>₹{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery</span>
                  <span>₹{deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold text-base pt-2 border-t border-border">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-3 bg-forestGreen text-cream font-poppins font-medium rounded-lg hover:bg-brown transition-all hover:scale-105"
              >
                Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
