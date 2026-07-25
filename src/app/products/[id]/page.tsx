import React from 'react';
import Link from 'next/link';
import { getProductById, products } from '@/data/products';

interface PageProps {
  params: Promise<{ id: string }>;
}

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
        <h2 className="serif" style={{ marginBottom: '24px' }}>Piece Not Found</h2>
        <p style={{ color: 'var(--silver)', marginBottom: '32px' }}>
          The piece you are looking for does not exist or has been removed from the collection.
        </p>
        <Link href="/products" className="btn">
          Back to Collection
        </Link>
      </div>
    );
  }

  const whatsappMessage = encodeURIComponent(
    `Hi Kansaara team, I am interested in the ${product.name}. Please share availability and details.`
  );
  const whatsappUrl = `https://wa.me/919876543210?text=${whatsappMessage}`;

  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  return (
    <div>
      <section className="section product-detail">
        <div className="container">
          <div className="crumb product-crumb">
            <Link href="/">Home</Link>
            <span className="crumb-sep">/</span>
            <Link href="/products">Collection</Link>
            <span className="crumb-sep">/</span>
            <span className="crumb-current">{product.name}</span>
          </div>

          <div className="grid-2 reveal product-hero-grid">
            <div
              className="placeholder product-hero-img"
              style={{
                backgroundImage: `url("${product.image}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />

            <div className="product-info">
              <div>
                <span className="eyebrow product-eyebrow">
                  {product.category.toUpperCase()} COLLECTION
                  {product.isBestSeller ? ' ✦ SIGNATURE' : ''}
                </span>
                <h1 className="product-title">{product.name}</h1>
                <div className="product-rating">
                  <span className="mono">★ {product.rating}</span>
                  <span className="product-rating-divider" />
                  <span className="mono">{product.reviewsCount} reviews</span>
                </div>
              </div>

              <p className="lede product-desc">{product.description}</p>

              <div className="product-actions">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  Inquire on WhatsApp <span className="arrow">→</span>
                </a>
                <Link href="/contact" className="btn btn-ghost">
                  Bespoke & Gifting
                </Link>
              </div>

              <div className="product-specs">
                <h4 className="product-specs-title">Specifications</h4>
                <ul className="offices">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <li key={key}>
                      <span>{key}</span>
                      <span className="spec-value">{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="grid-2 reveal">
            <div>
              <h3 className="eyebrow" style={{ color: 'var(--brand-gold)', marginBottom: '16px' }}>
                Ayurvedic Benefits
              </h3>
              <h2 className="serif benefit-heading">
                Why Choose <em>{product.category}</em>?
              </h2>
              <ul className="benefit-list">
                {product.benefits.map((benefit, idx) => (
                  <li key={idx}>
                    <span className="benefit-mark">✦</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card care-card">
              <h3 className="eyebrow" style={{ color: 'var(--brand-gold)', marginBottom: '16px' }}>
                Care & Maintenance
              </h3>
              <h2 className="serif benefit-heading">
                Preserving the <em>Lustre</em>
              </h2>
              <p className="care-intro">
                Fine metalware rewards gentle care. Follow these simple steps to keep
                its properties and finish intact for generations.
              </p>
              <ol className="care-list">
                {product.careInstructions.map((instruction, idx) => (
                  <li key={idx}>{instruction}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-num">[ CONTINUE EXPLORING ]</span>
              <h2>More from this <em>Collection</em></h2>
            </div>

            <div className={`related-grid reveal-stagger related-grid--${Math.min(related.length, 4)}`}>
              {related.map((suggested) => (
                <article key={suggested.id} className="related-card">
                  <Link
                    href={`/products/${suggested.id}`}
                    className="placeholder related-img"
                    style={{
                      backgroundImage: `url("${suggested.image}")`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  />
                  <div className="related-body">
                    <span className="mono related-cat">
                      {suggested.category.toUpperCase()}
                    </span>
                    <h3>
                      <Link href={`/products/${suggested.id}`}>{suggested.name}</Link>
                    </h3>
                    <Link href={`/products/${suggested.id}`} className="case-link">
                      Discover <span className="arrow">→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
