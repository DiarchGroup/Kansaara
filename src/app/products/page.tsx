'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { products, Product } from '@/data/products';

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [activeFilter, setActiveFilter] = useState<string>(initialCategory);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);

  // Sync state if search parameter changes
  useEffect(() => {
    const category = searchParams.get('category') || 'all';
    setActiveFilter(category);
  }, [searchParams]);

  // Filter products when activeFilter changes
  useEffect(() => {
    if (activeFilter === 'all') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === activeFilter));
    }
  }, [activeFilter]);

  const categories = [
    { label: 'All Metals', value: 'all' },
    { label: 'Ayurvedic Brass', value: 'brass' },
    { label: 'Hammered Copper', value: 'copper' },
    { label: 'Royal Kansa', value: 'kansa' },
  ];

  return (
    <div>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="crumb">Home / Shop</div>
          <h1>The Kansaara <em>Collection</em></h1>
          <p className="lede">
            Each piece is individually hand-beaten, tin-lined (where appropriate), and finished 
            by master metal smiths. Filter by metal type to find the perfect addition to your kitchen.
          </p>
        </div>
      </section>

      {/* Filter and Shop Grid */}
      <section className="section">
        <div className="container">
          {/* Active Filter Bar */}
          <div className="filter reveal" style={{ marginBottom: '48px' }}>
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveFilter(cat.value)}
                className={`filter-btn ${activeFilter === cat.value ? 'active' : ''}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="work-grid reveal-stagger">
            {filteredProducts.map((product, index) => {
              // Make the first item large for visual interest (matching CSS .work-item.large)
              const isLarge = index === 0;

              return (
                <div key={product.id} className={`work-item ${isLarge ? 'large' : ''}`}>
                  <Link href={`/products/${product.id}`} className="w-img placeholder">
                    <div
                      style={{
                        backgroundImage: `url("${product.image}")`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        width: '100%',
                        height: '100%',
                      }}
                    />
                  </Link>
                  <div className="w-body">
                    <div className="w-meta">
                      <span className="mono" style={{ color: 'var(--brand-gold)' }}>
                        {product.category.toUpperCase()} ✦ {product.isBestSeller ? 'BEST SELLER' : 'ARTISAN'}
                      </span>
                      <span className="mono">★ {product.rating} ({product.reviewsCount})</span>
                    </div>
                    <h3>
                      <Link href={`/products/${product.id}`}>{product.name}</Link>
                    </h3>
                    <p>{product.tagline}</p>
                    <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="serif" style={{ fontSize: '20px', color: 'var(--ink)' }}>
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <Link href={`/products/${product.id}`} className="btn">
                        View details <span className="arrow">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredProducts.length === 0 && (
            <div style={{ textAlign: 'center', padding: '64px 0', color: 'var(--silver)' }}>
              No products found in this category.
            </div>
          )}

          {/* Bottom Shared CTA Line */}
          <div className="cta-line reveal" style={{ marginTop: '96px' }}>
            <div>
              <h3 className="serif" style={{ fontSize: '24px' }}>Bespoke Crafting & Corporate Orders</h3>
              <p style={{ color: 'var(--silver)', fontSize: '14px', marginTop: '4px' }}>
                We design and forge customized gift sets, bronze plaques, and hospitality utensils.
              </p>
            </div>
            <div>
              <Link href="/contact" className="btn btn-ghost">
                Inquire Bespoke Orders
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="container" style={{ padding: '120px 0', textAlign: 'center', color: 'var(--brand-gold)' }}>
        <h3 className="serif">Loading Kansaara Catalog...</h3>
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
