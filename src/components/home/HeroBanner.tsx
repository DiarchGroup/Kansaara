import Link from 'next/link';

export default function HeroBanner() {
  return (
    <section
      className="hero-banner"
      style={{ backgroundImage: 'url("/images/hero_bg.png")' }}
    >
      <div className="hero-banner-inner reveal">
        <span className="hero-banner-eyebrow">Estd. 2026 ✦ Handmade in India</span>
        <h1>
          The Art of Pure <em>Metal</em> Living
        </h1>
        <p>
          Hand-hammered brass, copper, and kansa vessels — Ayurvedic wellness and
          UNESCO-recognized craft, brought back to the modern table.
        </p>
        <div className="hero-banner-actions">
          <Link href="/products" className="btn">
            Shop Collection <span className="arrow">→</span>
          </Link>
          <Link href="/about" className="btn btn-ghost">
            Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}
