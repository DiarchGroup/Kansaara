import type { CSSProperties } from 'react';
import Link from 'next/link';
import { products } from '@/data/products';
import MetalCollections from '@/components/home/MetalCollections';
import SignaturePieces from '@/components/home/SignaturePieces';
import BrandValues from '@/components/home/BrandValues';
import BrandQuote from '@/components/home/BrandQuote';
import BrandCta from '@/components/home/BrandCta';

export default function HomePage() {
  const signature = products.filter((p) => p.isBestSeller).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-meta">
            <span className="mono">ESTD. 2026</span>
            <span className="mono">✦ HANDMADE IN INDIA ✦</span>
            <span className="mono">PURE METALCRAFT</span>
          </div>

          <h1 className="hero-title reveal">
            <span className="line">
              <span className="reveal-word" style={{ '--d': '100ms' } as CSSProperties}>
                Pure Metals.
              </span>
            </span>
            <span className="line">
              <span className="reveal-word" style={{ '--d': '300ms' } as CSSProperties}>
                Ayurvedic <em className="italic">Wellness.</em>
              </span>
            </span>
            <span className="line">
              <span className="reveal-word" style={{ '--d': '500ms' } as CSSProperties}>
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
                Explore Collection <span className="arrow">→</span>
              </Link>
              <Link href="/about" className="btn btn-ghost">
                Our Story
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-rail">
          <div className="hero-rail-track">
            <span>
              ✦ 100% PURE BRASS COOKING ✦ NATURAL COPPER WATER PURIFICATION ✦ BALANCING KANSA BRONZE DINING ✦ DETOXIFYING ✦ HAND-HAMMERED BY TRADITIONAL CRAFTSMEN ✦ TRADITIONAL KALAI TIN-LINING ✦{' '}
            </span>
            <span>
              ✦ 100% PURE BRASS COOKING ✦ NATURAL COPPER WATER PURIFICATION ✦ BALANCING KANSA BRONZE DINING ✦ DETOXIFYING ✦ HAND-HAMMERED BY TRADITIONAL CRAFTSMEN ✦ TRADITIONAL KALAI TIN-LINING ✦{' '}
            </span>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="trust-bar">
        <div className="trust-stats">
          <div className="trust-stat">
            <div className="trust-stat-num">3</div>
            <div className="trust-stat-label">Signature Metals</div>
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

      {/* Metal taxonomy — text-first, no product photos */}
      <MetalCollections />

      {/* Product photography once — signature pieces */}
      <SignaturePieces products={signature} />

      {/* Philosophy — text columns */}
      <BrandValues />

      {/* Heritage quote */}
      <BrandQuote />

      {/* Closing CTA */}
      <BrandCta />
    </div>
  );
}
