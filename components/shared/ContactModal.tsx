'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { X, Send, CheckCircle2 } from 'lucide-react';
import './contact-modal.css';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', category: 'residential', message: '', consent: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && panelRef.current && backdropRef.current) {
      document.body.style.overflow = 'hidden';
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(panelRef.current, { x: '100%' }, { x: '0%', duration: 0.45, ease: 'power3.out' });
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose(); };
    if (isOpen) window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    document.body.style.overflow = '';
    if (panelRef.current && backdropRef.current) {
      gsap.to(panelRef.current, { x: '100%', duration: 0.35, ease: 'power2.in' });
      gsap.to(backdropRef.current, { opacity: 0, duration: 0.25, onComplete: onClose });
    } else {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="pk-modal-root">
      {/* Backdrop */}
      <div
        ref={backdropRef}
        className="pk-modal-backdrop"
        onClick={handleClose}
      />

      {/* Slide-out panel */}
      <div
        ref={panelRef}
        className="pk-modal-panel"
      >
        <div className="pk-modal-inner">
          {/* Header */}
          <div className="pk-modal-header">
            <div>
              <span className="pk-modal-eyebrow">COMMISSION INQUIRY</span>
              <h2 className="pk-modal-title">Start a Project</h2>
            </div>
            <button
              onClick={handleClose}
              className="pk-modal-close-btn"
              aria-label="Close modal"
            >
              <X size={16} />
            </button>
          </div>

          {submitted ? (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 16, padding: '64px 0' }}>
              <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(212,176,123,0.2)', border: '1px solid #D4B07B', color: '#D4B07B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircle2 size={32} />
              </div>
              <h3 className="pk-modal-title">Inquiry Received</h3>
              <p style={{ fontSize: 14, color: 'rgba(251,247,238,0.75)', fontFamily: 'var(--font-sans)', fontWeight: 300, maxWidth: 380, lineHeight: 1.7 }}>
                Thank you for contacting ARCORA. A principal partner will review your project details and respond within two business days.
              </p>
              <button
                onClick={() => { setSubmitted(false); handleClose(); }}
                className="pk-modal-submit-btn"
                style={{ width: 'auto', padding: '12px 32px', marginTop: 8 }}
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="pk-modal-form">
              {/* Name & Phone */}
              <div className="pk-modal-grid-2">
                <div>
                  <label className="pk-modal-label">Full Name *</label>
                  <input
                    type="text" required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="pk-modal-input"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="pk-modal-label">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="pk-modal-input"
                    placeholder="+91 98765 00000"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="pk-modal-label">Email Address *</label>
                <input
                  type="email" required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="pk-modal-input"
                  placeholder="hello@domain.com"
                />
              </div>

              {/* Category */}
              <div>
                <label className="pk-modal-label">Project Discipline</label>
                <div className="pk-modal-cat-wrap">
                  {[
                    { label: 'Residential', value: 'residential' },
                    { label: 'Commercial', value: 'commercial' },
                    { label: 'Landscape', value: 'landscape' },
                    { label: 'Interior', value: 'interior' },
                    { label: 'Consulting', value: 'other' },
                  ].map(cat => (
                    <button
                      type="button"
                      key={cat.value}
                      onClick={() => setFormData({ ...formData, category: cat.value })}
                      className={`pk-modal-cat-pill ${
                        formData.category === cat.value
                          ? 'pk-modal-cat-pill-active'
                          : 'pk-modal-cat-pill-inactive'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="pk-modal-label">Project Vision *</label>
                <textarea
                  required rows={4}
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="pk-modal-textarea"
                  placeholder="Describe the site location, approximate timeline, budget parameters, or vision..."
                />
              </div>

              {/* Consent */}
              <div className="pk-modal-consent-row">
                <input
                  type="checkbox" id="modal-consent" required
                  checked={formData.consent}
                  onChange={e => setFormData({ ...formData, consent: e.target.checked })}
                  style={{ accentColor: '#D4B07B', marginTop: 3, cursor: 'pointer' }}
                />
                <label htmlFor="modal-consent" style={{ fontSize: 12, color: 'rgba(251,247,238,0.7)', lineHeight: 1.6 }}>
                  I consent to ARCORA storing my contact details for the purpose of responding to this project inquiry.
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="pk-modal-submit-btn"
              >
                <span>Submit Inquiry</span>
                <Send size={14} />
              </button>
            </form>
          )}

          {/* Footer */}
          <div className="pk-modal-footer">
            ARCORA Architecture Studio · Mumbai, Lisbon &amp; Tokyo
          </div>
        </div>
      </div>
    </div>
  );
}
