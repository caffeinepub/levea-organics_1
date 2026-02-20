import { useState } from 'react';
import { useSubscribeToNewsletter } from '../hooks/useQueries';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  const subscribeMutation = useSubscribeToNewsletter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!email.trim()) {
      setError('Email is required');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Invalid email format');
      return;
    }

    try {
      await subscribeMutation.mutateAsync(email);
      setSuccess(true);
      setEmail('');
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError('Failed to subscribe. You may already be subscribed.');
    }
  };

  return (
    <section
      ref={ref}
      className={`py-16 bg-forestGreen transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-cream mb-4">
            Stay Connected
          </h2>
          <p className="font-poppins text-lg text-cream/90 mb-8">
            Subscribe to our newsletter for exclusive offers, recipes, and organic living tips
          </p>

          {success && (
            <div className="mb-6 p-4 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 rounded-lg">
              <p className="font-poppins">Thank you for subscribing!</p>
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200 rounded-lg">
              <p className="font-poppins">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 mb-4">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-6 py-4 rounded-lg bg-white text-forestGreen font-poppins focus:outline-none focus:ring-2 focus:ring-softGold"
            />
            <button
              type="submit"
              disabled={subscribeMutation.isPending}
              className="px-8 py-4 bg-softGold text-forestGreen font-poppins font-semibold rounded-lg hover:bg-softGold/90 transition-all hover:scale-105 disabled:opacity-50"
            >
              {subscribeMutation.isPending ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>

          <p className="font-poppins text-sm text-cream/70">
            We respect your privacy. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
