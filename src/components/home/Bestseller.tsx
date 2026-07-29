import Link from 'next/link';
import type { Product } from '@/data/products';

const categoryLabel: Record<Product['category'], string> = {
  brass: 'Brass',
  copper: 'Copper',
  kansa: 'Kansa',
};

export default function Bestseller({ products }: { products: Product[] }) {
  return (
    <section className="bestseller">
      <div className="container">
        <div className="bestseller-head reveal">
          <div>
            <h2>Bestsellers</h2>
            <p>The pieces our kitchens reach for every day.</p>
          </div>
          <Link href="/products" className="btn">
            View All
          </Link>
        </div>

        <div className="product-grid reveal-stagger">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="product-card"
            >
              {product.isBestSeller && <span className="product-badge">Bestseller</span>}
              <div
                className="product-card-img"
                style={{ backgroundImage: `url("${product.image}")` }}
              />
              <div className="product-card-body">
                <span className="product-card-cat">{categoryLabel[product.category]}</span>
                <h3>{product.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
