import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="logo-text">Antique Jewels</span>
          <p>Curated antique & vintage jewellery. Each piece has a story.</p>
        </div>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/products">Browse</Link>
          <Link to="/cart">Cart</Link>
        </div>
        <p className="footer-copy">&copy; {new Date().getFullYear()} Antique Jewels. All rights reserved.</p>
      </div>
      <style>{`
        .site-footer {
          background: var(--color-ink);
          color: #e8e2da;
          padding: 2.5rem 0;
          margin-top: 4rem;
        }
        .footer-inner {
          display: grid;
          gap: 1.5rem;
          text-align: center;
        }
        .footer-brand .logo-text {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 600;
        }
        .footer-brand p {
          margin: 0.5rem 0 0;
          font-size: 0.9rem;
          opacity: 0.85;
        }
        .footer-links {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
        }
        .footer-links a {
          color: var(--color-gold-light);
        }
        .footer-links a:hover { color: #fff; }
        .footer-copy {
          font-size: 0.8rem;
          opacity: 0.7;
          margin: 0;
        }
      `}</style>
    </footer>
  );
}
