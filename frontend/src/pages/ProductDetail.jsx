import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getProduct } from '../lib/api';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart, loading } = useCart();

  useEffect(() => {
    getProduct(id)
      .then(setProduct)
      .catch(() => setError('Product not found'));
  }, [id]);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product.id, qty);
  };

  if (error) return <div className="container page-section"><p className="error-message">{error}</p></div>;
  if (!product) return <div className="container page-section"><p>Loading…</p></div>;

  const { name, description, price, weight_grams, image_url, category, stock } = product;

  return (
    <div className="page-section product-detail">
      <div className="container detail-grid">
        <div className="detail-image-wrap card">
          {image_url ? (
            <img src={image_url} alt={name} className="detail-image" />
          ) : (
            <div className="detail-placeholder" />
          )}
        </div>
        <div className="detail-info">
          {category && <span className="weight-badge">{category.name}</span>}
          <h1 className="detail-title">{name}</h1>
          {description && <p className="detail-desc">{description}</p>}
          <div className="detail-meta">
            <span className="price detail-price">₹{Number(price).toLocaleString('en-IN')}</span>
            <span className="weight-badge">{weight_grams} g</span>
          </div>
          <form onSubmit={handleAddToCart} className="detail-form">
            <div className="input-group">
              <label>Quantity</label>
              <input
                type="number"
                min={1}
                max={stock || 1}
                value={qty}
                onChange={(e) => setQty(Number(e.target.value) || 1)}
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading || !stock}>
              {loading ? 'Adding…' : 'Add to Cart'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
