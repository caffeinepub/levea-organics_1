import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useSubmitContactForm } from '../hooks/useQueries';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const submitMutation = useSubmitContactForm();

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      await submitMutation.mutateAsync(formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      setErrors({ submit: 'Failed to submit form. Please try again.' });
    }
  };

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-playfair text-4xl md:text-5xl font-bold text-center mb-12">
          Get In Touch
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="font-playfair text-2xl font-semibold mb-6">Contact Information</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-forestGreen mt-1" />
                  <div>
                    <p className="font-poppins font-medium">Phone</p>
                    <a
                      href="tel:+919876543210"
                      className="font-poppins text-muted-foreground hover:text-forestGreen transition-colors"
                    >
                      +91 98765 43210
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-forestGreen mt-1" />
                  <div>
                    <p className="font-poppins font-medium">Email</p>
                    <a
                      href="mailto:hello@leveaorganics.com"
                      className="font-poppins text-muted-foreground hover:text-forestGreen transition-colors"
                    >
                      hello@leveaorganics.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-forestGreen mt-1" />
                  <div>
                    <p className="font-poppins font-medium">Location</p>
                    <p className="font-poppins text-muted-foreground">
                      Village Farms, Rural India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-muted p-6 rounded-lg">
              <h3 className="font-playfair text-xl font-semibold mb-3">Business Hours</h3>
              <p className="font-poppins text-muted-foreground">
                Monday - Saturday: 9:00 AM - 6:00 PM
                <br />
                Sunday: Closed
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card border border-border rounded-lg p-8">
            <h2 className="font-playfair text-2xl font-semibold mb-6">Send Us a Message</h2>

            {submitted && (
              <div className="mb-6 p-4 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 rounded-lg">
                <p className="font-poppins">Thank you! Your message has been sent successfully.</p>
              </div>
            )}

            {errors.submit && (
              <div className="mb-6 p-4 bg-destructive/10 text-destructive rounded-lg">
                <p className="font-poppins">{errors.submit}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block font-poppins font-medium mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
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
                <label htmlFor="email" className="block font-poppins font-medium mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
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

              <div>
                <label htmlFor="message" className="block font-poppins font-medium mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`w-full px-4 py-3 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-forestGreen font-poppins resize-none ${
                    errors.message ? 'border-destructive' : 'border-border'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-sm text-destructive font-poppins">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitMutation.isPending}
                className="w-full py-3 bg-forestGreen text-cream font-poppins font-medium rounded-lg hover:bg-brown transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitMutation.isPending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
