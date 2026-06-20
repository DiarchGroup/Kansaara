import React from 'react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container reveal">
          <div className="crumb">Home / Our Legacy</div>
          <h1>Reviving the <em>Hammered</em> Metalcraft of India</h1>
          <p className="lede">
            Kansaara is dedicated to preserving the traditional art of forging and hand-beating 
            brass, copper, and bronze kitchenware. Our mission is to integrate ancient Ayurvedic 
            wisdom into modern lifestyles, while supporting standard artisan communities.
          </p>
        </div>
      </section>

      {/* Main Narrative */}
      <section className="section">
        <div className="container">
          <div className="grid-2 reveal">
            <div>
              <h3 className="eyebrow" style={{ marginBottom: '16px' }}>The Craft Legacy</h3>
              <h2 className="serif" style={{ fontSize: '36px', lineHeight: '1.2', marginBottom: '24px', color: 'var(--brand-gold)' }}>
                Handcrafted by the Kansaara Smiths
              </h2>
              <p style={{ color: 'var(--ink-2)', marginBottom: '16px' }}>
                For centuries, the Kansaaras—traditional copper and bronze smiths of Northern India—have 
                passed down the science of alloy casting and hammer-beating. Hammering is not merely decorative; 
                it compresses the metal molecules, making the vessel incredibly dense, durable, and highly conductive.
              </p>
              <p style={{ color: 'var(--ink-2)' }}>
                In 2017, we noticed a sharp decline in this ancient trade due to cheap, chemically-coated aluminum 
                and non-stick cookware. Kansaara was born to build an ethical supply chain that brings these healthy 
                metals back to modern kitchens while providing master craftsmen with sustainable livelihoods.
              </p>
            </div>
            <div className="placeholder" style={{ minHeight: '360px', backgroundImage: 'url("/images/artisan_working.png")', backgroundSize: 'cover', backgroundPosition: 'center' }}>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section" style={{ background: 'var(--paper-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <div className="section-head reveal">
            <span className="section-num">[ OUR JOURNEY ]</span>
            <h2>Milestones in <em>Craft Preservation</em></h2>
          </div>

          <div className="timeline reveal-stagger">
            <div className="t-row">
              <div className="t-year">2017</div>
              <div className="t-dot"></div>
              <div className="t-body">
                <h4>Founding of Kansaara Collective</h4>
                <p>
                  A small collective of 5 traditional artisan families in Haryana partnered with designers 
                  to start prototyping modern kitchenware designs using ancient forging techniques.
                </p>
              </div>
            </div>

            <div className="t-row">
              <div className="t-year">2019</div>
              <div className="t-dot"></div>
              <div className="t-body">
                <h4>UNESCO Recognition</h4>
                <p>
                  Our workshop methods were highlighted and celebrated as part of the UNESCO Intangible Cultural 
                  Heritage preservation list for traditional metalcraft in India.
                </p>
              </div>
            </div>

            <div className="t-row">
              <div className="t-year">2021</div>
              <div className="t-dot"></div>
              <div className="t-body">
                <h4>Eco-Friendly Melting Setup</h4>
                <p>
                  We designed and deployed smoke-free induction furnaces in our Panchkula workshops, 
                  drastically improving air quality and workspace safety for our metal craftsmen.
                </p>
              </div>
            </div>

            <div className="t-row">
              <div className="t-year">2024</div>
              <div className="t-dot"></div>
              <div className="t-body">
                <h4>D2C Growth & Shark Tank India</h4>
                <p>
                  Showcasing our ethical craft model on national television, we raised support to establish 
                  artisan retail nodes across Delhi NCR and scale our digital store.
                </p>
              </div>
            </div>

            <div className="t-row">
              <div className="t-year">2026</div>
              <div className="t-dot"></div>
              <div className="t-body">
                <h4>50+ Families Supported</h4>
                <p>
                  Today, Kansaara stands as a premier design-led heritage brand. We connect 50+ master 
                  craftsmen directly with conscious customers worldwide, ensuring the fire of the forge stays lit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metal Care Guide (Anchor) */}
      <section id="care" className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="section-num">[ METAL CARE ]</span>
            <h2>How to Care for <em>Your Vessels</em></h2>
          </div>

          <div className="grid-2 reveal">
            <div className="card">
              <h3 style={{ color: 'var(--brand-gold)', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.06em', fontFamily: 'var(--f-caps)', fontSize: '16px' }}>
                Brass & Copper Care
              </h3>
              <p style={{ color: 'var(--ink-2)', fontSize: '15px', lineHeight: '1.6', marginBottom: '16px' }}>
                Pure copper and brass naturally oxidize over time, developing a beautiful dark green-brown patina. 
                This is a sign of standard metal purity.
              </p>
              <ul style={{ color: 'var(--silver)', fontSize: '14px', listStyleType: 'disc', paddingLeft: '20px', display: 'grid', gap: '8px' }}>
                <li>Wash with warm water and mild dish soap using a soft sponge.</li>
                <li>To restore the original gold shine, scrub with a mixture of tamarind, lemon, and salt.</li>
                <li>Avoid using abrasive metal wire scrubbers as they scratch the surface.</li>
                <li>Dry immediately with a clean cotton towel to prevent water spots.</li>
              </ul>
            </div>

            <div className="card">
              <h3 style={{ color: 'var(--brand-gold)', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.06em', fontFamily: 'var(--f-caps)', fontSize: '16px' }}>
                Tin-Lining (Kalai) & Kansa Care
              </h3>
              <p style={{ color: 'var(--ink-2)', fontSize: '15px', lineHeight: '1.6', marginBottom: '16px' }}>
                Brass cookware is lined with tin (Kalai) to prevent reacting with sour ingredients. Kansa is naturally 
                non-reactive and requires no lining.
              </p>
              <ul style={{ color: 'var(--silver)', fontSize: '14px', listStyleType: 'disc', paddingLeft: '20px', display: 'grid', gap: '8px' }}>
                <li>Do not scrape the tin lining. Use wooden or silicone spatulas during cooking.</li>
                <li>Do not leave empty tin-lined vessels on high flames.</li>
                <li>Get your brass vessels re-tinned (Kalai) once every 8-12 months.</li>
                <li>Kansa can be cleaned normally. Do not microwave or clean in a dishwasher.</li>
              </ul>
            </div>
          </div>

          {/* Shared CTA Line */}
          <div className="cta-line reveal" style={{ marginTop: '64px' }}>
            <div>
              <h3 className="serif" style={{ fontSize: '24px' }}>Ready to enrich your culinary experience?</h3>
              <p style={{ color: 'var(--silver)', fontSize: '14px', marginTop: '4px' }}>Discover the perfect combination of design and wellness.</p>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <Link href="/products" className="btn">
                Shop Catalog
              </Link>
              <Link href="/contact" className="btn btn-ghost">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
