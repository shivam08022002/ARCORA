'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    category: 'residential',
    message: '',
    consent: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Inquiry submitted:', formData);
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left info column */}
          <div className="lg:col-span-5">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-grey-400 mb-4">
              Get In Touch
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.03em] mb-8">
              Start a <em className="italic">Project</em>
            </h1>
            <p className="text-sm font-light text-grey-500 leading-relaxed mb-12">
              We welcome inquiries for new architecture, interior, and landscape commissions worldwide.
            </p>

            <div className="space-y-8 pt-8 border-t border-grey-200">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-grey-400 mb-2">San Francisco Studio</p>
                <p className="text-sm font-light text-black">450 Sutter Street, Suite 1200</p>
                <p className="text-sm font-light text-grey-500">San Francisco, CA 94108, USA</p>
                <p className="text-xs font-mono text-grey-400 mt-1">+1 (415) 555-0120</p>
              </div>

              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-grey-400 mb-2">Lisbon Studio</p>
                <p className="text-sm font-light text-black">Rua das Janelas Verdes 48</p>
                <p className="text-sm font-light text-grey-500">1200-691 Lisboa, Portugal</p>
                <p className="text-xs font-mono text-grey-400 mt-1">+351 21 555 0190</p>
              </div>

              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-grey-400 mb-2">Electronic Mail</p>
                <p className="text-sm font-light text-black">hello@arcora.studio</p>
                <p className="text-sm font-light text-grey-500">press@arcora.studio</p>
              </div>
            </div>
          </div>

          {/* Right form column */}
          <div className="lg:col-span-7 bg-grey-100/60 p-8 md:p-12 border border-grey-200">
            {submitted ? (
              <div className="py-20 text-center">
                <h2 className="font-serif text-3xl mb-4">Inquiry Received</h2>
                <p className="text-sm text-grey-500 font-light max-w-md mx-auto">
                  Thank you for contacting ARCORA. A principal partner will review your message and respond within two business days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <h2 className="font-serif text-2xl mb-6">Inquiry Form</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.15em] text-grey-400 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-grey-200 p-3 text-xs outline-none focus:border-black transition-colors"
                      placeholder="Jane Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.15em] text-grey-400 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border border-grey-200 p-3 text-xs outline-none focus:border-black transition-colors"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.15em] text-grey-400 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-grey-200 p-3 text-xs outline-none focus:border-black transition-colors"
                      placeholder="jane@domain.com"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.15em] text-grey-400 mb-2">
                      Project Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={e => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-white border border-grey-200 p-3 text-xs outline-none focus:border-black transition-colors cursor-pointer"
                    >
                      <option value="residential">Residential Architecture</option>
                      <option value="commercial">Commercial / Tower</option>
                      <option value="landscape">Landscape & Urbanism</option>
                      <option value="interior">Interior & Heritage Craft</option>
                      <option value="other">Consulting / Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-[0.15em] text-grey-400 mb-2">
                    Project Details & Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white border border-grey-200 p-3 text-xs outline-none focus:border-black transition-colors resize-none"
                    placeholder="Tell us about the site location, approximate timeline, budget parameters, or vision..."
                  />
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <input
                    type="checkbox"
                    id="page-consent"
                    required
                    checked={formData.consent}
                    onChange={e => setFormData({ ...formData, consent: e.target.checked })}
                    className="mt-0.5 accent-black cursor-pointer"
                  />
                  <label htmlFor="page-consent" className="text-xs text-grey-500 leading-normal">
                    I consent to ARCORA storing my contact details for the purpose of responding to this project inquiry.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-black text-white text-xs font-medium uppercase tracking-[0.2em] hover:bg-grey-800 transition-colors cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
