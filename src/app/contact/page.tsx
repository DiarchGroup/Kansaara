'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function ContactIcon({ type }: { type: 'mail' | 'phone' | 'pin' | 'clock' | 'arrow' }) {
  const paths = {
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" />,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  };

  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[type]}
    </svg>
  );
}

function ContactForm() {
  const searchParams = useSearchParams();
  const defaultSubject = searchParams.get('inquiry') || 'general';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: defaultSubject,
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }
    // Simulate standard API request
    setTimeout(() => {
      setStatus('success');
    }, 800);
  };

  return (
    <div>
      {status === 'success' ? (
        <div className="card" style={{ padding: '48px', textAlign: 'center' }}>
          <span className="mono" style={{ color: 'var(--brand-gold)', fontSize: '24px', display: 'block', marginBottom: '16px' }}>✦ SUBMITTED ✦</span>
          <h2 className="serif" style={{ marginBottom: '16px' }}>Thank You for Reaching Out</h2>
          <p style={{ color: 'var(--ink-2)', maxWidth: '50ch', margin: '0 auto 24px' }}>
            We have received your message. Our artisan community managers will review your inquiry 
            and get back to you within 24-48 business hours.
          </p>
          <button onClick={() => setStatus('idle')} className="btn btn-ghost">
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="form">
          <div className="row">
            <label>
              <span className="form-label">Your Name *</span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="E.g., Devendra Singh"
                required
              />
            </label>
            <label>
              <span className="form-label">Email Address *</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="E.g., devendra@gmail.com"
                required
              />
            </label>
          </div>

          <div className="row">
            <label>
              <span className="form-label">Phone Number</span>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="E.g., +91 98765 43210"
              />
            </label>
            <label>
              <span className="form-label">Inquiry Type</span>
              <select name="inquiryType" value={formData.inquiryType} onChange={handleChange}>
                <option value="general">General Inquiry</option>
                <option value="bespoke">Bespoke Commission / Custom sizing</option>
                <option value="gifting">Corporate / Festive Gifting Sets</option>
                <option value="workshop">Artisan Workshop Heritage Visit</option>
              </select>
            </label>
          </div>

          <label>
            <span className="form-label">Your Message *</span>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us what you are looking for (dimensions, metal type, custom tin-lining preferences)..."
              rows={6}
              required
            />
          </label>

          <button type="submit" className="btn form-submit">
            Send Message <span className="arrow">→</span>
          </button>

          <div className={`form-error ${status === 'error' ? 'show' : ''}`}>
            Please fill in all required fields (*) and try again.
          </div>
        </form>
      )}
    </div>
  );
}

export default function ContactPage() {
  return (
    <div>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container reveal">
          <div className="crumb">Home / Contact Us</div>
          <h1>Let&apos;s talk about <em>Utensils</em></h1>
          <p className="lede">
            Have questions about tin-lining, metal benefits, customized corporate gifting, or 
            wholesale orders? Fill out the form or reach out directly to our artisan office.
          </p>
        </div>
      </section>

      {/* Contact Grid Section */}
      <section className="section">
        <div className="container">
          <div className="contact-grid reveal">
            {/* Left Column: Form */}
            <div>
              <h3 className="eyebrow" style={{ marginBottom: '24px' }}>Send an Inquiry</h3>
              <Suspense fallback={<p style={{ color: 'var(--brand-gold)' }}>Loading Form...</p>}>
                <ContactForm />
              </Suspense>
            </div>

            {/* Right Column: Contact Details Sidebar */}
            <aside className="lux-contact-info">
              <div>
                <span className="lux-contact-info-number">01</span>
                <p className="lux-kicker">Connect with us</p>
                <a href="mailto:info@grihabandhu.com"><ContactIcon type="mail" /> <span>info@grihabandhu.com</span></a>
                <a href="tel:+919031845736"><ContactIcon type="phone" /> <span>+91 90318 45736</span></a>
              </div>
              <div>
                <span className="lux-contact-info-number">02</span>
                <p className="lux-kicker">Visit our studio</p>
                <p><ContactIcon type="pin" /> <span>Basant Vihar Colony,<br />Anandpuri, Patna</span></p>
                <p><ContactIcon type="clock" /> <span>Mon–Sat · 9:00 AM–6:00 PM</span></p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Studio Contact Section */}
      <section className="lux-contact-section">
        <div className="container">
          <div className="lux-studio-card reveal">
            <div className="lux-studio-copy">
              <p className="lux-kicker">Our studio</p>
              <h2>A place for plans,<br /><em>possibilities and people.</em></h2>
              <p>Meet our architects and project specialists, share your site and vision, and leave with a clear picture of what comes next.</p>
              <a href="https://maps.google.com/?q=Basant+Vihar+Colony+Anandpuri+Patna" target="_blank" rel="noreferrer">
                Get directions <ContactIcon type="arrow" />
              </a>
            </div>
            <div className="lux-studio-map">
              <iframe
                title="GrihaBandhu studio location in Anandpuri, Patna"
                src="https://maps.google.com/maps?q=Basant%20Vihar%20Colony%2C%20Anandpuri%2C%20Patna%2C%20Bihar&t=&z=15&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <span>Patna · Bihar</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
