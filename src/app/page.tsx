import React from 'react';
import Link from 'next/link';
import { products } from '@/data/products';

export default function HomePage() {
  const bestSellers = products.filter(p => p.isBestSeller);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-meta">
            <span className="mono">ESTD. 2026</span>
            <span className="mono">✦ HANDMADE IN INDIA ✦</span>
            <span className="mono">STATUS: IN STOCK</span>
          </div>

          <h1 className="hero-title reveal">
            <span className="line">
              <span className="reveal-word" style={{ '--d': '100ms' } as React.CSSProperties}>
                Pure Metals.
              </span>
            </span>
            <span className="line">
              <span className="reveal-word" style={{ '--d': '300ms' } as React.CSSProperties}>
                Ayurvedic <em className="italic">Wellness.</em>
              </span>
            </span>
            <span className="line">
              <span className="reveal-word" style={{ '--d': '500ms' } as React.CSSProperties}>
                For Modern Living.
              </span>
            </span>
          </h1>

          <div className="hero-foot">
            <div>
              <p className="lede">
                Kansaara revives the traditional craftsmanship of hammering pure brass, copper, 
                and bronze. We bring health-centric kitchenware back into your dining spaces.
              </p>
              <p className="hero-tagline">
                UNESCO-RECOGNIZED LEGACY / 100% TOXIN-FREE
              </p>
            </div>
            <div className="hero-actions">
              <Link href="/products" className="btn">
                Explore Shop <span className="arrow">→</span>
              </Link>
              <Link href="/about" className="btn btn-ghost">
                Our Story
              </Link>
            </div>
          </div>
        </div>

        {/* Scrolling Ticker Rail */}
        <div className="hero-rail">
          <div className="hero-rail-track">
            <span>✦ 100% PURE BRASS COOKING ✦ NATURAL COPPER WATER PURIFICATION ✦ BALANCING KANSA BRONZE DINING ✦ DETOXIFYING ✦ HAND-HAMMERED BY TRADITIONAL CRAFTSMEN ✦ TRADITIONAL KALAI TIN-LINING ✦ </span>
            <span>✦ 100% PURE BRASS COOKING ✦ NATURAL COPPER WATER PURIFICATION ✦ BALANCING KANSA BRONZE DINING ✦ DETOXIFYING ✦ HAND-HAMMERED BY TRADITIONAL CRAFTSMEN ✦ TRADITIONAL KALAI TIN-LINING ✦ </span>
          </div>
        </div>
      </section>

      {/* Trust Stats Bar */}
      <section className="trust-bar">
        <div className="trust-stats">
          <div className="trust-stat">
            <div className="trust-stat-num">50+</div>
            <div className="trust-stat-label">Master Artisans</div>
          </div>
          <div className="trust-stat">
            <div className="trust-stat-num">100%</div>
            <div className="trust-stat-label">Pure Food-Grade Alloys</div>
          </div>
          <div className="trust-stat">
            <div className="trust-stat-num">15+</div>
            <div className="trust-stat-label">Ayurvedic Benefits</div>
          </div>
          <div className="trust-stat">
            <div className="trust-stat-num">10k+</div>
            <div className="trust-stat-label">Happy Kitchens</div>
          </div>
          <div className="trust-stat">
            <div className="trust-stat-num">UNESCO</div>
            <div className="trust-stat-label">Heritage Craft</div>
          </div>
        </div>
      </section>

      {/* Divisions Section */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="section-num">[ 01 / COLLECTION ]</span>
            <h2>Our Signature <em>Metals</em></h2>
          </div>

          <div className="divisions-grid reveal-stagger">
            {/* Featured card spans 2 columns */}
            <div className="division-card division-card--featured">
              <div className="division-card-top">
                <span className="division-num">01</span>
                <span className="division-tag">Royal Dinnerware</span>
              </div>
              <h3 className="division-name">The Kansa (Bronze) Collection</h3>
              <p className="division-desc">
                Known as the &quot;healing metal,&quot; Kansa is an alloy of copper and tin. 
                Eating from our hand-beaten Kansa plates balances pH, purifies food, 
                and keeps sour foods safe and alkalized. Perfect for standard family dining.
              </p>
              <Link href="/products?category=kansa" style={{ marginTop: 'auto', alignSelf: 'flex-start' }} className="btn btn-ghost">
                Browse Kansa
              </Link>
            </div>

            {/* Brass Card */}
            <div className="division-card">
              <div className="division-card-top">
                <span className="division-num">02</span>
                <span className="division-tag">Slow Cooking</span>
              </div>
              <h3 className="division-name">Traditional Brass</h3>
              <p className="division-desc">
                Heavy-bottom cookware finished with traditional tin-lining (Kalai). Retains 97% of nutrients.
              </p>
              <Link href="/products?category=brass" style={{ marginTop: 'auto', alignSelf: 'flex-start' }} className="btn btn-ghost">
                Browse Brass
              </Link>
            </div>

            {/* Copper Card */}
            <div className="division-card">
              <div className="division-card-top">
                <span className="division-num">03</span>
                <span className="division-tag">Daily Hydration</span>
              </div>
              <h3 className="division-name">Pure Copper</h3>
              <p className="division-desc">
                Naturally sterilizes, detoxifies, and alkalizes water stored overnight. Excellent for wellness.
              </p>
              <Link href="/products?category=copper" style={{ marginTop: 'auto', alignSelf: 'flex-start' }} className="btn btn-ghost">
                Browse Copper
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sectors Grid Section */}
      <section className="section" style={{ background: 'var(--paper-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <div className="section-head reveal">
            <span className="section-num">[ 02 / CATEGORY ]</span>
            <h2>Curated Kitchen <em>Cuisines</em></h2>
          </div>

          <div className="sectors-grid reveal-stagger">
            <div className="sector-card">
              <div className="sector-card-head">
                <div className="sector-meta">
                  <span>HEALTH</span>
                  <span>COOKING</span>
                </div>
                <div className="sector-arrow">↗</div>
              </div>
              <h3>Ayurvedic <em>Cookware</em></h3>
              <p>
                From tin-lined kadhais to heavy topias, cook your daily meals in metal 
                that boosts immunity, strengthens hair, and enriches every bite with minerals.
              </p>
              <div className="placeholder dark sector-img" style={{ backgroundImage: 'url("/images/products/brass_kadhai.png")', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                {!products[0] && "BRASS COOKWARE"}
              </div>
            </div>

            <div className="sector-card">
              <div className="sector-card-head">
                <div className="sector-meta">
                  <span>WELLNESS</span>
                  <span>HYDRATION</span>
                </div>
                <div className="sector-arrow">↗</div>
              </div>
              <h3>Therapeutic <em>Drinkware</em></h3>
              <p>
                Water stored in copper dispensers and tumblers balances the three doshas (Vata, Pitta, Kapha) 
                and serves as a natural immune shield.
              </p>
              <div className="placeholder dark sector-img" style={{ backgroundImage: 'url("/images/products/copper_dispenser.png")', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                {!products[1] && "COPPER WELLNESS"}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers Case Studies */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="section-num">[ 03 / BEST SELLERS ]</span>
            <h2>Most Loved <em>Vessels</em></h2>
          </div>

          <div className="cases reveal-stagger">
            {bestSellers.slice(0, 3).map((product, idx) => (
              <div key={product.id} className={`case ${idx === 0 ? 'case-lg' : ''}`}>
                <Link href={`/products/${product.id}`} className="case-img-wrap">
                  <div
                    className="case-img placeholder"
                    style={{
                      backgroundImage: `url("${product.image}")`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  />
                </Link>
                <div className="case-body">
                  <span className="mono">{product.category} ✦ BEST SELLER</span>
                  <h3>{product.name}</h3>
                  <p>{product.tagline}</p>
                  <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="mono" style={{ fontSize: '16px', color: 'var(--brand-gold)' }}>
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <Link href={`/products/${product.id}`} className="btn btn-ghost" style={{ padding: '8px 16px', fontSize: '11px' }}>
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values / Principles */}
      <section className="section section--values">
        <div className="container">
          <div className="values-head reveal">
            <span className="section-num">[ 04 / OUR VALUES ]</span>
            <h2>Our Core <em>Philosophy</em></h2>
          </div>

          <div className="values reveal-stagger">
            <div className="value">
              <div className="value-num">01 / PURITY</div>
              <h3>Uncompromised Alloys</h3>
              <p>
                We certify that every item is free from lead, heavy metal impurities, and synthetic chemicals. 
                Only pure copper, tin, and copper-tin alloys are forged.
              </p>
            </div>
            <div className="value">
              <div className="value-num">02 / HERITAGE</div>
              <h3>UNESCO Preservation</h3>
              <p>
                We actively sustain the livelihoods of India&apos;s traditional Thathera and Kansaara smiths, 
                keeping their hammer-beating craft alive.
              </p>
            </div>
            <div className="value">
              <div className="value-num">03 / FAIR WAGES</div>
              <h3>Ethical Sourcing</h3>
              <p>
                Every artisan is paid fair wages, directly from our revenues, bypassing middlemen 
                to support craft development communities.
              </p>
            </div>
            <div className="value">
              <div className="value-num">04 / SUSTAINABILITY</div>
              <h3>Standard Longevity</h3>
              <p>
                Our metalware is designed to last generations. Highly recyclable, biodegradable, and 
                environmentally neutral.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="section--founder section">
        <div className="container">
          <div className="founder-grid reveal">
            <div className="placeholder" style={{ aspectRatio: '1/1', backgroundImage: 'url("/images/artisan_working.png")', backgroundSize: 'cover', backgroundPosition: 'center', height: '400px' }}>
            </div>
            <div>
              <span className="founder-quote-mark">&ldquo;</span>
              <blockquote className="founder-quote">
                The sound of the hammer hitting the metal is the heartbeat of our heritage. 
                With Kansaara, we are not just selling cookware; we are returning health, 
                pride, and a UNESCO craft legacy back to the heart of the home.
              </blockquote>
              <div className="founder-attribution">
                Artisan Ram Lal ✦ Master Bronze Craftsman
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investor / Support CTA */}
      <section className="section--investor">
        <div className="container reveal">
          <h2>Support the <em>Metal Craft Revival</em></h2>
          <p className="lede">
            By purchasing from Kansaara, you contribute directly to the artisan development funds, 
            helping build community workshops and training the next generation of master metalsmiths.
          </p>
          <div className="investor-actions">
            <Link href="/products" className="btn">
              Shop Collections
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Bespoke Inquiries
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
