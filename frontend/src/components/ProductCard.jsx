import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const { id, name, price, weight_grams, image_url, category_name } = product;

  return (
    <Link to={`/products/${id}`} className="product-card card">
      <div className="product-card-image">
        {image_url ? (
          <img src={image_url} alt={name} loading="lazy" />
        ) : (
          <div className="product-card-placeholder" />
        )}
        {category_name && (
          <span className="product-card-category">{category_name}</span>
        )}
      </div>
      <div className="product-card-body">
        <h3 className="product-card-title">{name}</h3>
        <div className="product-card-meta">
          <span className="price">₹{Number(price).toLocaleString('en-IN')}</span>
          <span className="weight-badge">{weight_grams} g</span>
        </div>
      </div>
      <style>{`
        .product-card {
          display: block;
          color: inherit;
          text-decoration: none;
        }
        .product-card:hover { color: inherit; }
        .product-card-image {
          aspect-ratio: 1;
          overflow: hidden;
          background: var(--color-border);
          position: relative;
        }
        .product-card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .product-card-placeholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #e8e2da 0%, #d4cfc7 100%);
        }
        .product-card-category {
          position: absolute;
          bottom: 0.5rem;
          left: 0.5rem;
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          background: rgba(255,255,255,0.9);
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
        }
        .product-card-body { padding: 1rem; }
        .product-card-title {
          font-family: var(--font-display);
          font-size: 1.15rem;
          margin: 0 0 0.5rem;
          font-weight: 600;
          line-height: 1.3;
        }
        .product-card-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          flex-wrap: wrap;
        }
      `}</style>
    </Link>
  );
}
