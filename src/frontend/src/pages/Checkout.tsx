import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useCart } from '../context/CartContext';
import { useGetProducts } from '../hooks/useQueries';
import OrderConfirmation from '../components/OrderConfirmation';
import { IMAGES } from '../utils/imageAssets';

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const { data: products = [] } = useGetProducts();
  const navigate = useNavigate();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'cod',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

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

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Invalid email';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = 'Invalid phone number';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.pincode.trim()) newErrors.pincode = 'Pincode is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setShowConfirmation(true);
  };

  const handleConfirmationClose = () => {
    setShowConfirmation(false);
    clearCart();
    navigate({ to: '/shop' });
  };

  if (cart.length === 0 && !showConfirmation) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-playfair text-3xl font-bold mb-4">Your cart is empty</h2>
          <button
            onClick={() => navigate({ to: '/shop' })}
            className="px-6 py-3 bg-forestGreen text-cream font-poppins font-medium rounded-lg hover:bg-brown transition-all"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-playfair text-4xl md:text-5xl font-bold text-center mb-12">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Billing Form */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-lg p-6 md:p-8">
              <h2 className="font-playfair text-2xl font-semibold mb-6">Billing Details</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-poppins font-medium mb-2">Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-4 py-3 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-forestGreen font-poppins ${
                        errors.name ? 'border-destructive' : 'border-border'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-destructive font-poppins">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-poppins font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-3 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-forestGreen font-poppins ${
                        errors.email ? 'border-destructive' : 'border-border'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-destructive font-poppins">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block font-poppins font-medium mb-2">Phone *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-forestGreen font-poppins ${
                      errors.phone ? 'border-destructive' : 'border-border'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-destructive font-poppins">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block font-poppins font-medium mb-2">Address *</label>
                  <textarea
                    rows={3}
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-forestGreen font-poppins resize-none ${
                      errors.address ? 'border-destructive' : 'border-border'
                    }`}
                  />
                  {errors.address && (
                    <p className="mt-1 text-sm text-destructive font-poppins">{errors.address}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block font-poppins font-medium mb-2">City *</label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className={`w-full px-4 py-3 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-forestGreen font-poppins ${
                        errors.city ? 'border-destructive' : 'border-border'
                      }`}
                    />
                    {errors.city && (
                      <p className="mt-1 text-sm text-destructive font-poppins">{errors.city}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-poppins font-medium mb-2">State *</label>
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className={`w-full px-4 py-3 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-forestGreen font-poppins ${
                        errors.state ? 'border-destructive' : 'border-border'
                      }`}
                    />
                    {errors.state && (
                      <p className="mt-1 text-sm text-destructive font-poppins">{errors.state}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-poppins font-medium mb-2">Pincode *</label>
                    <input
                      type="text"
                      value={formData.pincode}
                      onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                      className={`w-full px-4 py-3 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-forestGreen font-poppins ${
                        errors.pincode ? 'border-destructive' : 'border-border'
                      }`}
                    />
                    {errors.pincode && (
                      <p className="mt-1 text-sm text-destructive font-poppins">
                        {errors.pincode}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block font-poppins font-medium mb-4">Payment Method</label>
                  <div className="space-y-3">
                    {['cod', 'upi', 'card'].map((method) => (
                      <label key={method} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method}
                          checked={formData.paymentMethod === method}
                          onChange={(e) =>
                            setFormData({ ...formData, paymentMethod: e.target.value })
                          }
                          className="w-4 h-4 text-forestGreen"
                        />
                        <span className="font-poppins">
                          {method === 'cod'
                            ? 'Cash on Delivery'
                            : method === 'upi'
                            ? 'UPI Payment'
                            : 'Credit/Debit Card'}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-forestGreen text-cream font-poppins font-medium text-lg rounded-lg hover:bg-brown transition-all hover:scale-105"
                >
                  Place Order
                </button>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg p-6 sticky top-24">
              <h2 className="font-playfair text-2xl font-semibold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                {cartWithDetails.map((item) => (
                  <div key={Number(item.productId)} className="flex gap-3">
                    <img
                      src={IMAGES.getProductImage(item.product?.image || '')}
                      alt={item.product?.name || 'Product'}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div className="flex-1">
                      <p className="font-poppins text-sm font-medium">{item.product?.name}</p>
                      <p className="font-poppins text-sm text-muted-foreground">
                        Qty: {Number(item.quantity)}
                      </p>
                    </div>
                    <p className="font-poppins text-sm font-medium">
                      ₹{(item.price * Number(item.quantity)).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-2 font-poppins text-sm border-t border-border pt-4">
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
                <div className="flex justify-between font-semibold text-lg pt-2 border-t border-border">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showConfirmation && <OrderConfirmation onClose={handleConfirmationClose} />}
    </div>
  );
}
