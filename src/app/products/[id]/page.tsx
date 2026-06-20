import React from 'react';
import Link from 'next/link';
import { getProductById, products } from '@/data/products';

interface PageProps {
  params: Promise<{ id: string }>;
}

// Generate static params for all products (SSG support)
export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="container" style={{ padding: '120px 0', textAlign: 'center' }}>
        <h2 className="serif" style={{ marginBottom: '24px' }}>Product Not Found</h2>
        <p style={{ color: 'var(--silver)', marginBottom: '32px' }}>
          The product you are looking for does not exist or has been discontinued.
        </p>
        <Link href="/products" className="btn">
          Back to Shop
        </Link>
      </div>
    );
  }

  // Pre-filled WhatsApp message for inquiry/order
  const whatsappMessage = encodeURIComponent(
    `Hi Kansaara team, I am interested in purchasing the ${product.name} (Price: ₹${product.price}). Please share the shipping details and availability.`
  );
  const whatsappUrl = `https://wa.me/919876543210?text=${whatsappMessage}`;

  return (
    <div>
      {/* Product Hero Details */}
      <section className="section" style={{ paddingTop: '120px' }}>
        <div className="container">
          <div className="crumb" style={{ marginBottom: '32px', fontSize: '11px', fontFamily: 'var(--f-caps)', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--silver)' }}>
            <Link href="/" style={{ color: 'var(--silver)' }}>Home</Link> /{' '}
            <Link href="/products" style={{ color: 'var(--silver)' }}>Shop</Link> /{' '}
            <span style={{ color: 'var(--brand-gold)' }}>{product.name}</span>
          </div>

          <div className="grid-2 reveal">
            {/* Product Image */}
            <div
              className="placeholder"
              style={{
                aspectRatio: '4/5',
                backgroundImage: `url("${product.image}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '480px',
                border: '1px solid var(--line)',
              }}
            />

            {/* Product Details info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <span className="eyebrow" style={{ color: 'var(--brand-gold)', display: 'block', marginBottom: '8px' }}>
                  {product.category.toUpperCase()} COLLECTION
                </span>
                <h1 className="serif" style={{ fontSize: 'clamp(32px, 3.5vw, 48px)', lineHeight: '1.1', color: 'var(--ink)' }}>
                  {product.name}
                </h1>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginTop: '12px' }}>
                  <span className="mono" style={{ color: 'var(--silver)' }}>★ {product.rating}</span>
                  <span style={{ width: '1px', height: '12px', background: 'var(--line)' }} />
                  <span className="mono" style={{ color: 'var(--silver)' }}>{product.reviewsCount} customer reviews</span>
                </div>
              </div>

              <div style={{ fontSize: '28px', color: 'var(--brand-gold)', fontFamily: 'var(--f-display)' }}>
                ₹{product.price.toLocaleString('en-IN')}
                <span style={{ fontSize: '12px', color: 'var(--silver)', fontFamily: 'var(--f-body)', marginLeft: '12px', verticalAlign: 'middle' }}>
                  (Inclusive of all taxes)
                </span>
              </div>

              <p className="lede" style={{ fontSize: '16px', color: 'var(--ink-2)' }}>
                {product.description}
              </p>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '12px' }}>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  Buy on WhatsApp <span className="arrow">→</span>
                </a>
                <Link href="/contact?inquiry=bespoke" className="btn btn-ghost">
                  Inquire Corporate Gifting
                </Link>
              </div>

              {/* Specifications List using the .offices / list format */}
              <div style={{ marginTop: '24px', borderTop: '1px solid var(--line)', paddingTop: '24px' }}>
                <h4 style={{ color: 'var(--brand-gold)', fontFamily: 'var(--f-caps)', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px' }}>
                  Specifications
                </h4>
                <ul className="offices" style={{ display: 'grid', gap: '0' }}>
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <li key={key} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--line-soft)', fontSize: '14px' }}>
                      <span style={{ color: 'var(--silver)' }}>{key}</span>
                      <span style={{ color: 'var(--ink-2)', fontWeight: '600' }}>{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits and Care Details */}
      <section className="section" style={{ background: 'var(--paper-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <div className="grid-2 reveal">
            {/* Ayurvedic Benefits */}
            <div>
              <h3 className="eyebrow" style={{ color: 'var(--brand-gold)', marginBottom: '16px' }}>Ayurvedic Benefits</h3>
              <h2 className="serif" style={{ fontSize: '32px', marginBottom: '24px' }}>Why Choose <em>{product.category}</em>?</h2>
              <ul style={{ display: 'grid', gap: '16px' }}>
                {product.benefits.map((benefit, idx) => (
                  <li key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', color: 'var(--ink-2)', fontSize: '15px' }}>
                    <span style={{ color: 'var(--brand-gold)', fontWeight: 'bold' }}>✦</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Metal Care Guide */}
            <div className="card">
              <h3 className="eyebrow" style={{ color: 'var(--brand-gold)', marginBottom: '16px' }}>Care & Maintenance</h3>
              <h2 className="serif" style={{ fontSize: '32px', marginBottom: '24px' }}>Preserving the <em>Lustre</em></h2>
              <p style={{ color: 'var(--silver)', fontSize: '14px', marginBottom: '20px' }}>
                Artisan metalware requires gentle cleaning to prevent damage and keep its properties intact. 
                Follow these simple steps:
              </p>
              <ul style={{ display: 'grid', gap: '12px', listStyleType: 'decimal', paddingLeft: '20px', color: 'var(--ink-2)', fontSize: '14px' }}>
                {product.careInstructions.map((instruction, idx) => (
                  <li key={idx}>{instruction}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Suggested Products */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="section-num">[ OTHER UTENSILS ]</span>
            <h2>Complete the <em>Collection</em></h2>
          </div>

          <div className="grid-4 reveal-stagger">
            {products
              .filter((p) => p.id !== product.id && p.category === product.category)
              .slice(0, 4)
              .map((suggested) => (
                <div key={suggested.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '24px' }}>
                  <Link
                    href={`/products/${suggested.id}`}
                    className="placeholder"
                    style={{
                      aspectRatio: '1/1',
                      backgroundImage: `url("${suggested.image}")`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      height: '180px',
                    }}
                  />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: '1' }}>
                    <span className="mono" style={{ color: 'var(--brand-gold)', fontSize: '9px' }}>
                      {suggested.category.toUpperCase()}
                    </span>
                    <h3 style={{ fontSize: '16px' }}>
                      <Link href={`/products/${suggested.id}`}>{suggested.name}</Link>
                    </h3>
                    <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px' }}>
                      <span className="mono" style={{ color: 'var(--ink-2)' }}>
                        ₹{suggested.price.toLocaleString('en-IN')}
                      </span>
                      <Link href={`/products/${suggested.id}`} className="btn btn-ghost" style={{ padding: '6px 12px', fontSize: '10px' }}>
                        View
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
