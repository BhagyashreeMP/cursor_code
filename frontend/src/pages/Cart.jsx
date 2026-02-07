import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, loading, updateItem, removeItem } = useCart();

  if (!cart) {
    return (
      <div className="container page-section">
        <p>Loading cart...</p>
      </div>
    );
  }

  const { items, total_amount, total_weight_grams, total_items } = cart;

  if (items.length === 0) {
    return (
      <div className="page-section">
        <div className="container cart-empty">
          <h2 className="section-title">Your cart is empty</h2>
          <Link to="/products" className="btn btn-primary">Browse collection</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-section">
      <div className="container">
        <h1 className="section-title">Your Cart</h1>
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <div key={item.id} className="cart-item card">
                <div className="cart-item-image">
                  {item.image_url ? (
                    <img src={item.image_url} alt={item.product_name} />
                  ) : (
                    <div className="cart-item-placeholder" />
                  )}
                </div>
                <div className="cart-item-details">
                  <h3>{item.product_name}</h3>
                  <p className="cart-item-meta">
                    ₹{Number(item.price).toLocaleString('en-IN')} × {item.quantity}
                    <span className="weight-badge">{item.weight_grams} g each</span>
                  </p>
                  <div className="cart-item-actions">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        if (v >= 1) updateItem(item.id, v);
                      }}
                      disabled={loading}
                    />
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => removeItem(item.id)}
                      disabled={loading}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="cart-item-total price">
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary card">
            <h3>Summary</h3>
            <p>Items: {total_items}</p>
            <p>Total weight: {total_weight_grams} g</p>
            <p className="price summary-total">Total: ₹{Number(total_amount).toLocaleString('en-IN')}</p>
            <Link to="/checkout" className="btn btn-primary btn-full">Proceed to Checkout</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
