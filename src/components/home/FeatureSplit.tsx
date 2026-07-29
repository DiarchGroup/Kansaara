import Link from 'next/link';

export default function FeatureSplit() {
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="feature-split reveal">
          <div className="feature-copy">
            <span className="eyebrow">Enliven your kitchen</span>
            <h2>
              Hammered by hand, <em>seasoned</em> by generations
            </h2>
            <p>
              Each vessel is beaten over an open forge by Thathera smiths, then fire-tinned
              with pure Kalai. No coatings, no shortcuts — cookware that keeps 93–97% of
              your food&apos;s nutrients and grows more beautiful with every year of use.
            </p>
            <Link href="/products" className="btn">
              Shop Now
            </Link>
          </div>
          <div
            className="feature-img"
            style={{ backgroundImage: 'url("/images/artisan_working.png")' }}
          />
        </div>
      </div>
    </section>
  );
}
