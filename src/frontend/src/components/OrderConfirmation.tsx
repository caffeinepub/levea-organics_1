import { CheckCircle } from 'lucide-react';

interface OrderConfirmationProps {
  onClose: () => void;
}

export default function OrderConfirmation({ onClose }: OrderConfirmationProps) {
  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-50 animate-in fade-in duration-300" />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-background rounded-lg shadow-2xl max-w-md w-full p-8 animate-in zoom-in-95 duration-300">
          <div className="text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h2 className="font-playfair text-3xl font-bold mb-4">Order Confirmed!</h2>
            <p className="font-poppins text-muted-foreground mb-6">
              Thank you for your order. We'll send you a confirmation email shortly with tracking
              details.
            </p>
            <button
              onClick={onClose}
              className="w-full py-3 bg-forestGreen text-cream font-poppins font-medium rounded-lg hover:bg-brown transition-all hover:scale-105"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
