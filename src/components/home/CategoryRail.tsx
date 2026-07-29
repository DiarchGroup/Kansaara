import Link from 'next/link';
import { products } from '@/data/products';

const cards = [
  { name: 'Brass', category: 'brass', image: '/images/products/brass_kadhai.png' },
  { name: 'Copper', category: 'copper', image: '/images/products/copper_dispenser.png' },
  { name: 'Kansa', category: 'kansa', image: '/images/products/kansa_thali_set.png' },
  { name: 'The Full Collection', category: null, image: '/images/artisan_working.png' },
] as const;

export default function CategoryRail() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-num">Shop by Metal</span>
          <h2>
            Three metals, one <em>living</em> tradition
          </h2>
        </div>

        <div className="cat-rail reveal">
          {cards.map((card) => {
            const count = card.category
              ? products.filter((p) => p.category === card.category).length
              : products.length;

            return (
              <Link
                key={card.name}
                href={card.category ? `/products?category=${card.category}` : '/products'}
                className="cat-card"
                style={{ backgroundImage: `url("${card.image}")` }}
              >
                <div className="cat-card-body">
                  <h3>{card.name}</h3>
                  <span>{count} {count === 1 ? 'item' : 'items'}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
