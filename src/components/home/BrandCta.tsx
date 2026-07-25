import Link from 'next/link';

export default function BrandCta() {
  return (
    <section className="section--investor">
      <div className="container reveal">
        <h2>
          Experience the <em>Metal Craft Revival</em>
        </h2>
        <p className="lede">
          Discover vessels forged for wellness and designed for modern living.
          Inquire about our collections, bespoke gift sets, and hospitality commissions.
        </p>
        <div className="investor-actions">
          <Link href="/products" className="btn">
            View Collection
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            Bespoke Inquiries
          </Link>
        </div>
      </div>
    </section>
  );
}
