import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          {/* Logo & Tagline */}
          <div>
            <div className="footer-mark">
              KANSAARA <span>Artisans</span>
            </div>
            <p className="footer-tagline">
              Preserving the UNESCO-recognized heritage of Indian metal smiths. 
              Every vessel is meticulously hand-hammered to bring traditional 
              wellness and timeless beauty to your dining space.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4>Navigation</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">Our Legacy</Link></li>
              <li><Link href="/products">Shop Products</Link></li>
              <li><Link href="/team">Master Artisans</Link></li>
              <li><Link href="/contact">Inquiries & Contact</Link></li>
            </ul>
          </div>

          {/* Materials */}
          <div>
            <h4>Our Metals</h4>
            <ul>
              <li><Link href="/products?category=brass">Ayurvedic Brass</Link></li>
              <li><Link href="/products?category=copper">Hammered Copper</Link></li>
              <li><Link href="/products?category=kansa">Pure Kansa (Bronze)</Link></li>
              <li><Link href="/about#care">Metal Care Guide</Link></li>
              <li><Link href="/about# UNESCO">Heritage Preservation</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4>Contact Us</h4>
            <div className="footer-contact-block">
              <p className="footer-address">
                Kansaara Craft Center<br />
                Artisan Hub, Phase 1, Panchkula,<br />
                Haryana - 134113, India
              </p>
              <a href="mailto:info@kansaara.com" className="footer-contact-link">
                info@kansaara.com
              </a>
              <a href="tel:+919876543210" className="footer-contact-link">
                +91 98765 43210
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Kansaara. All Rights Reserved.</span>
          <span>Preserving Heritage ✦ Handcrafted in India</span>
        </div>
      </div>
    </footer>
  );
}
