import Link from 'next/link';

const metals = [
  {
    name: 'Kansa',
    alloy: 'Copper + Tin',
    tag: 'Dinnerware',
    desc: 'Bell metal that balances pH and brings ritual to every meal.',
    href: '/products?category=kansa',
  },
  {
    name: 'Brass',
    alloy: 'Copper + Zinc',
    tag: 'Cookware',
    desc: 'Tin-lined vessels that retain heat, flavour, and nutrients.',
    href: '/products?category=brass',
  },
  {
    name: 'Copper',
    alloy: '99.9% Pure',
    tag: 'Drinkware',
    desc: 'Naturally purifying storage for water you drink every day.',
    href: '/products?category=copper',
  },
] as const;

export default function MetalCollections() {
  return (
    <section className="section metals-section">
      <div className="container">
        <div className="metals-intro reveal">
          <span className="section-num">The Collection</span>
          <h2>
            Three metals. <em>One craft legacy.</em>
          </h2>
          <p className="lede">
            Each metal serves a purpose — healing dinnerware, nutrient-rich cookware,
            and purifying drinkware — forged in the same tradition of hand-beaten purity.
          </p>
        </div>

        <div className="metal-index reveal-stagger">
          {metals.map((metal) => (
            <Link key={metal.name} href={metal.href} className="metal-index-item">
              <div className="metal-index-top">
                <span className="metal-index-tag">{metal.tag}</span>
                <span className="metal-index-alloy">{metal.alloy}</span>
              </div>
              <h3 className="metal-index-name">{metal.name}</h3>
              <p className="metal-index-desc">{metal.desc}</p>
              <span className="case-link">
                Explore {metal.name} <span className="arrow">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
