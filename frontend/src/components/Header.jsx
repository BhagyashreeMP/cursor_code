import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { cart } = useCart();
  const count = cart?.total_items ?? 0;

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          <span className="logo-text">Antique Jewels</span>
          <span className="logo-tagline">Timeless Treasures</span>
        </Link>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/products">Browse</Link>
          <Link to="/cart" className="cart-link">
            Cart
            {count > 0 && <span className="cart-count">{count}</span>}
          </Link>
        </nav>
      </div>
      <style>{`
        .site-header {
          background: var(--color-surface);
          border-bottom: 1px solid var(--color-border);
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.25rem;
        }
        .logo {
          display: flex;
          flex-direction: column;
          color: var(--color-ink);
        }
        .logo:hover { color: var(--color-ink); }
        .logo-text {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 600;
          letter-spacing: 0.02em;
        }
        .logo-tagline {
          font-size: 0.7rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--color-gold);
          margin-top: 0.1rem;
        }
        .nav {
          display: flex;
          align-items: center;
          gap: 1.75rem;
        }
        .nav a {
          color: var(--color-ink-muted);
          font-weight: 500;
          font-size: 0.95rem;
        }
        .nav a:hover { color: var(--color-gold); }
        .cart-link {
          position: relative;
          padding: 0.4rem 0.6rem;
        }
        .cart-count {
          position: absolute;
          top: -4px;
          right: -4px;
          background: var(--color-gold);
          color: #fff;
          font-size: 0.7rem;
          font-weight: 600;
          min-width: 1.2rem;
          height: 1.2rem;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>
    </header>
  );
}
