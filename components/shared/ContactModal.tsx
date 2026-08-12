'use client';

import { useState } from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    consent: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Store in mock data layer
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', message: '', consent: false });
      onClose();
    }, 2000);
  };

  return (
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-end transition-all duration-500 ${
        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/60 transition-opacity duration-500 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      {/* Slide-out panel */}
      <div
        className={`relative w-full max-w-[520px] h-full bg-white overflow-y-auto transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col justify-between min-h-full p-8 md:p-12">
          {/* Header */}
          <div>
            <div className="flex items-center justify-between mb-12">
              <h2 className="font-serif text-3xl">Get in Touch</h2>
              <button
                onClick={onClose}
                className="text-xs font-medium uppercase tracking-[0.2em] text-grey-500 hover:text-black transition-colors cursor-pointer"
                aria-label="Close contact form"
              >
                Close
              </button>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-20">
                <p className="font-serif text-2xl mb-2">Thank you</p>
                <p className="text-sm text-grey-500">We&apos;ll be in touch shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label className="block text-[10px] font-medium uppercase tracking-[0.2em] text-grey-500 mb-3">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full border-b border-grey-200 pb-3 text-sm font-light outline-none focus:border-black transition-colors bg-transparent"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-medium uppercase tracking-[0.2em] text-grey-500 mb-3">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full border-b border-grey-200 pb-3 text-sm font-light outline-none focus:border-black transition-colors bg-transparent"
                    placeholder="+1 (000) 000-0000"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-medium uppercase tracking-[0.2em] text-grey-500 mb-3">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full border-b border-grey-200 pb-3 text-sm font-light outline-none focus:border-black transition-colors bg-transparent"
                    placeholder="you@company.com"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-medium uppercase tracking-[0.2em] text-grey-500 mb-3">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className="w-full border-b border-grey-200 pb-3 text-sm font-light outline-none focus:border-black transition-colors bg-transparent resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    required
                    checked={formData.consent}
                    onChange={e => setFormData({ ...formData, consent: e.target.checked })}
                    className="mt-1 accent-black"
                  />
                  <label htmlFor="consent" className="text-xs text-grey-500 leading-relaxed">
                    I agree to the processing of my personal data in accordance with the privacy policy.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-black text-white text-xs font-medium uppercase tracking-[0.2em] hover:bg-grey-800 transition-colors cursor-pointer"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Footer info */}
          <div className="mt-16 pt-8 border-t border-grey-200">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-grey-400 mb-4">
              General Inquiries
            </p>
            <p className="text-sm text-grey-600">hello@arcora.studio</p>
            <p className="text-sm text-grey-600">+1 (415) 555-0120</p>
          </div>
        </div>
      </div>
    </div>
  );
}
