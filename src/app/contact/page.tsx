'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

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
            <div className="contact-side">
              <h3 className="serif" style={{ fontSize: '24px', color: 'var(--brand-gold)' }}>
                Direct Connection
              </h3>

              <div className="contact-block">
                <span className="eyebrow" style={{ fontSize: '10px', display: 'block', marginBottom: '8px' }}>
                  CALL CUSTOMER SUPPORT
                </span>
                <a href="tel:+919876543210" style={{ fontSize: '18px', fontWeight: 'bold' }}>
                  +91 98765 43210
                </a>
                <p style={{ color: 'var(--silver)', fontSize: '13px', margin: '4px 0 0' }}>
                  Available Mon-Sat: 10:00 AM - 6:00 PM IST
                </p>
              </div>

              <div className="contact-block">
                <span className="eyebrow" style={{ fontSize: '10px', display: 'block', marginBottom: '8px' }}>
                  EMAIL INQUIRIES
                </span>
                <a href="mailto:info@kansaara.com" style={{ fontSize: '18px', fontWeight: 'bold' }}>
                  info@kansaara.com
                </a>
              </div>

              <div className="contact-block">
                <span className="eyebrow" style={{ fontSize: '10px', display: 'block', marginBottom: '8px' }}>
                  OUR WORKSHOPS & OUTLETS
                </span>
                <ul className="offices" style={{ display: 'grid', gap: '0' }}>
                  <li>
                    <span>Panchkula Studio</span>
                    <span style={{ color: 'var(--silver)', fontSize: '13px' }}>Phase 1, Haryana</span>
                  </li>
                  <li>
                    <span>New Delhi Gallery</span>
                    <span style={{ color: 'var(--silver)', fontSize: '13px' }}>Lodhi Colony</span>
                  </li>
                  <li>
                    <span>Artisan Workshop</span>
                    <span style={{ color: 'var(--silver)', fontSize: '13px' }}>Jandiala Guru, Punjab</span>
                  </li>
                </ul>
              </div>

              <div className="contact-block">
                <span className="eyebrow" style={{ fontSize: '10px', display: 'block', marginBottom: '8px' }}>
                  SOCIAL GUILDS
                </span>
                <div className="contact-social">
                  <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
                  <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer">WhatsApp</a>
                  <a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map View Section */}
      <section className="section" style={{ background: 'var(--paper-3)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <div className="section-head reveal">
            <span className="section-num">[ CRAFT REGION ]</span>
            <h2>Our Historical <em>Locations</em></h2>
          </div>

          {/* Styled Map Box */}
          <div className="contact-map placeholder dark reveal" style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '48px', textTransform: 'none', fontFamily: 'var(--f-body)', color: 'var(--ink-2)', textAlign: 'center', background: 'radial-gradient(circle at center, #102040 0%, #060E1C 100%)' }}>
            <span className="mono" style={{ color: 'var(--brand-gold)', fontSize: '14px', letterSpacing: '0.15em' }}>
              ✦ ARTISAN GUILD LOCATIONS ✦
            </span>
            <h3 className="serif" style={{ fontSize: '32px', color: 'var(--ink)' }}>
              Punjab Thathera Art Legacy
            </h3>
            <p style={{ maxWidth: '60ch', fontSize: '15px', color: 'var(--silver)', margin: '0 auto', lineHeight: '1.6' }}>
              Our workshops are centered in Jandiala Guru, Amritsar district, Punjab, India. 
              The metal craft of the Thatheras of Jandiala Guru constitutes a unique traditional technique 
              of manufacturing brass and copper vessels, recognized on UNESCO&apos;s Intangible Heritage list.
            </p>
            <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '16px' }}>
              <div style={{ border: '1px solid var(--line)', padding: '12px 24px', background: 'rgba(6, 14, 28, 0.5)' }}>
                <span className="mono" style={{ color: 'var(--brand-gold)', fontSize: '11px', display: 'block' }}>LATITUDE</span>
                <span style={{ fontSize: '14px', fontWeight: 'bold' }}>31.5647° N</span>
              </div>
              <div style={{ border: '1px solid var(--line)', padding: '12px 24px', background: 'rgba(6, 14, 28, 0.5)' }}>
                <span className="mono" style={{ color: 'var(--brand-gold)', fontSize: '11px', display: 'block' }}>LONGITUDE</span>
                <span style={{ fontSize: '14px', fontWeight: 'bold' }}>75.0270° E</span>
              </div>
            </div>
            <div style={{ color: 'var(--brand-gold)', marginTop: '24px', fontSize: '14px', fontWeight: 'bold' }}>
              📍 10+ active furnaces working in Amritsar district, Punjab
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
