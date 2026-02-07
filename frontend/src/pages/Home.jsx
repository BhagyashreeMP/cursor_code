import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getProducts } from '../lib/api';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    getProducts().then(setFeatured).catch(() => setFeatured([]));
  }, []);

  const show = featured.slice(0, 6);

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <h1 className="hero-title">Timeless Treasures</h1>
          <p className="hero-subtitle">
            Curated antique and vintage jewellery. Each piece tells a story from another era.
          </p>
          <Link to="/products" className="btn btn-primary">Browse Collection</Link>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <h2 className="section-title">Featured Pieces</h2>
          {show.length > 0 ? (
            <div className="product-grid">
              {show.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <p style={{ textAlign: 'center', color: 'var(--color-ink-muted)' }}>
              Loading featured pieces…
            </p>
          )}
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link to="/products" className="btn btn-outline">View All</Link>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-inner">
          <span>Authenticated Antiques</span>
          <span>Secure Checkout</span>
          <span>Careful Packaging</span>
        </div>
      </section>
    </>
  );
}
