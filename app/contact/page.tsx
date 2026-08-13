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
    <div className="section-cream pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left info column */}
          <div className="lg:col-span-5 space-y-6">
            <p className="eyebrow text-gold">Get In Touch</p>
            <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">
              Start a <em className="italic font-serif font-light text-gold">Project</em>
            </h1>
            <p className="font-sans text-sm font-light text-ink/75 leading-relaxed">
              We welcome inquiries for new architecture, interior, and landscape commissions worldwide.
            </p>

            <div className="space-y-8 pt-8 border-t border-ink/10">
              <div>
                <p className="eyebrow text-gold text-xs mb-2">San Francisco Studio</p>
                <p className="text-sm font-sans font-medium text-ink">450 Sutter Street, Suite 1200</p>
                <p className="text-sm font-sans font-light text-ink/70">San Francisco, CA 94108, USA</p>
                <p className="text-xs font-sans text-gold mt-1 font-semibold">+1 (415) 555-0120</p>
              </div>

              <div>
                <p className="eyebrow text-gold text-xs mb-2">Lisbon Studio</p>
                <p className="text-sm font-sans font-medium text-ink">Rua das Janelas Verdes 48</p>
                <p className="text-sm font-sans font-light text-ink/70">1200-691 Lisboa, Portugal</p>
                <p className="text-xs font-sans text-gold mt-1 font-semibold">+351 21 555 0190</p>
              </div>

              <div>
                <p className="eyebrow text-gold text-xs mb-2">Electronic Mail</p>
                <p className="text-sm font-sans font-medium text-ink">hello@arcora.studio</p>
                <p className="text-sm font-sans font-light text-ink/70">press@arcora.studio</p>
              </div>
            </div>
          </div>

          {/* Right form column */}
          <div className="lg:col-span-7 bg-forest-deep p-8 md:p-12 rounded-[32px] text-cream border border-gold/30 shadow-2xl">
            {submitted ? (
              <div className="py-20 text-center space-y-4">
                <span className="eyebrow text-gold">Inquiry Submitted</span>
                <h2 className="font-display text-3xl font-bold text-cream">Thank You</h2>
                <p className="text-sm text-cream/70 font-sans font-light max-w-md mx-auto leading-relaxed">
                  Your project message has been received by ARCORA Studio. A principal partner will review your requirements and respond within two business days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <span className="eyebrow text-gold text-xs block mb-1">Commission Inquiry</span>
                  <h2 className="font-display text-2xl font-bold text-cream">Project Inquiry Form</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block eyebrow text-[10px] text-gold mb-2">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-transparent border-b border-cream/20 pb-3 text-sm text-cream outline-none focus:border-gold transition-colors placeholder:text-cream/30"
                      placeholder="Jane Doe"
                    />
                  </div>

                  <div>
                    <label className="block eyebrow text-[10px] text-gold mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-transparent border-b border-cream/20 pb-3 text-sm text-cream outline-none focus:border-gold transition-colors placeholder:text-cream/30"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block eyebrow text-[10px] text-gold mb-2">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent border-b border-cream/20 pb-3 text-sm text-cream outline-none focus:border-gold transition-colors placeholder:text-cream/30"
                      placeholder="jane@domain.com"
                    />
                  </div>

                  <div>
                    <label className="block eyebrow text-[10px] text-gold mb-2">Project Category</label>
                    <select
                      value={formData.category}
                      onChange={e => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-forest border-b border-cream/20 pb-3 text-sm text-cream outline-none focus:border-gold transition-colors cursor-pointer"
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
                  <label className="block eyebrow text-[10px] text-gold mb-2">Project Details & Message *</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-transparent border-b border-cream/20 pb-3 text-sm text-cream outline-none focus:border-gold transition-colors resize-none placeholder:text-cream/30"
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
                    className="mt-0.5 accent-gold cursor-pointer"
                  />
                  <label htmlFor="page-consent" className="text-xs text-cream/60 leading-normal">
                    I consent to ARCORA storing my contact details for the purpose of responding to this project inquiry.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gold text-cream text-xs font-sans font-semibold uppercase tracking-[0.2em] hover:bg-gold/90 transition-colors cursor-pointer rounded-full shadow-lg"
                  data-magnetic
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
