import Link from 'next/link';
import type { Product } from '@/data/products';

interface SignaturePiecesProps {
  products: Product[];
}

export default function SignaturePieces({ products }: SignaturePiecesProps) {
  if (products.length === 0) return null;

  const [featured, ...rest] = products;

  return (
    <section className="section section--alt signature-section">
      <div className="container">
        <div className="signature-head reveal">
          <div>
            <span className="section-num">Signature Pieces</span>
            <h2>
              Vessels for the <em>modern home</em>
            </h2>
          </div>
          <Link href="/products" className="btn btn-ghost">
            View full collection <span className="arrow">→</span>
          </Link>
        </div>

        <div className="signature-layout reveal">
          <Link href={`/products/${featured.id}`} className="signature-featured">
            <div
              className="signature-featured-img"
              style={{ backgroundImage: `url("${featured.image}")` }}
            />
            <div className="signature-featured-body">
              <span className="mono">
                {featured.category} ✦ signature
              </span>
              <h3>{featured.name}</h3>
              <p>{featured.tagline}</p>
              <span className="case-link">
                Discover piece <span className="arrow">→</span>
              </span>
            </div>
          </Link>

          <div className="signature-side">
            {rest.slice(0, 2).map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="signature-side-item"
              >
                <div
                  className="signature-side-img"
                  style={{ backgroundImage: `url("${product.image}")` }}
                />
                <div className="signature-side-body">
                  <span className="mono">{product.category}</span>
                  <h3>{product.name}</h3>
                  <p>{product.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
