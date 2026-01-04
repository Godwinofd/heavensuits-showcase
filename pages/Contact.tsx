import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { Button } from '../components/Button';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your enquiry. Our team will contact you shortly.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h1 className="text-4xl font-serif text-navy-900 mb-6">Get in Touch</h1>
            <p className="text-stone-600 text-lg mb-10 leading-relaxed">
              Whether you're planning a corporate relocation, a long-term stay, or just have a question about our properties, our team is here to help.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4 text-navy-900">
                  <Phone size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-serif text-navy-900 mb-1">Phone</h3>
                  <p className="text-stone-600 mb-1">+44 20 7123 4567</p>
                  <p className="text-stone-500 text-sm">Mon-Fri, 9am - 6pm GMT</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4 text-navy-900">
                  <Mail size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-serif text-navy-900 mb-1">Email</h3>
                  <p className="text-stone-600 mb-1">reservations@havensuites.com</p>
                  <p className="text-stone-500 text-sm">We reply within 2 hours</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4 text-navy-900">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-serif text-navy-900 mb-1">Head Office</h3>
                  <p className="text-stone-600">
                    123 Kensington High St<br />
                    London W8 6EA<br />
                    United Kingdom
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-navy-50 border border-navy-100">
              <div className="flex items-center mb-4 text-navy-900">
                 <MessageSquare size={20} className="mr-2" />
                 <span className="font-serif text-lg">FAQ</span>
              </div>
              <p className="text-stone-600 text-sm mb-4">
                Looking for quick answers? Check our Frequently Asked Questions for information on check-in times, amenities, and cancellation policies.
              </p>
              <a href="#" className="text-navy-900 font-medium text-sm underline hover:text-navy-700">View FAQ</a>
            </div>
          </div>

          {/* Form */}
          <div className="bg-stone-50 p-8 md:p-10 border border-stone-200">
            <h2 className="text-2xl font-serif text-navy-900 mb-6">Send an Enquiry</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 border border-stone-300 bg-white focus:ring-2 focus:ring-navy-900 focus:border-transparent outline-none transition-shadow"
                    placeholder="John Doe"
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-stone-300 bg-white focus:ring-2 focus:ring-navy-900 focus:border-transparent outline-none transition-shadow"
                    placeholder="john@example.com"
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-stone-700 mb-1">Interest</label>
                <select
                  id="subject"
                  name="subject"
                  className="w-full px-4 py-3 border border-stone-300 bg-white focus:ring-2 focus:ring-navy-900 focus:border-transparent outline-none transition-shadow"
                  onChange={handleChange}
                >
                  <option value="">Select a topic</option>
                  <option value="booking">New Booking Enquiry</option>
                  <option value="corporate">Corporate Partnership</option>
                  <option value="property">List Your Property</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-1">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full px-4 py-3 border border-stone-300 bg-white focus:ring-2 focus:ring-navy-900 focus:border-transparent outline-none transition-shadow resize-none"
                  placeholder="Tell us about your stay requirements..."
                  onChange={handleChange}
                ></textarea>
              </div>

              <Button type="submit" fullWidth className="mt-4">
                Send Message
              </Button>
              <p className="text-xs text-stone-500 text-center mt-4">
                By submitting this form, you agree to our privacy policy.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};