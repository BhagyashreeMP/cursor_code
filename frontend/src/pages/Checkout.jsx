import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { checkout } from '../lib/api';

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, refreshCart } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    shipping_address: '',
    city: '',
    state: '',
    postal_code: '',
    payment_method: 'card',
  });

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container page-section">
        <p>Your cart is empty. <Link to="/products">Browse products</Link>.</p>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const order = await checkout({
        customer_name: form.customer_name,
        customer_email: form.customer_email,
        customer_phone: form.customer_phone || null,
        shipping_address: form.shipping_address,
        city: form.city,
        state: form.state || null,
        postal_code: form.postal_code || null,
        payment_method: form.payment_method,
      });
      refreshCart();
      navigate(`/order/${order.id}`, { state: { order } });
    } catch (err) {
      setError(err.message || 'Checkout failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-section">
      <div className="container checkout-layout">
        <h1 className="section-title">Checkout</h1>
        <form onSubmit={handleSubmit} className="checkout-form card">
          <h3>Shipping and contact</h3>
          <div className="input-group">
            <label>Full name *</label>
            <input name="customer_name" value={form.customer_name} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label>Email *</label>
            <input type="email" name="customer_email" value={form.customer_email} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label>Phone</label>
            <input type="tel" name="customer_phone" value={form.customer_phone} onChange={handleChange} />
          </div>
          <div className="input-group">
            <label>Address *</label>
            <textarea name="shipping_address" value={form.shipping_address} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <div className="input-group">
              <label>City *</label>
              <input name="city" value={form.city} onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>State</label>
              <input name="state" value={form.state} onChange={handleChange} />
            </div>
            <div className="input-group">
              <label>Postal code</label>
              <input name="postal_code" value={form.postal_code} onChange={handleChange} />
            </div>
          </div>
          <div className="input-group">
            <label>Payment method</label>
            <select name="payment_method" value={form.payment_method} onChange={handleChange}>
              <option value="card">Card</option>
              <option value="cod">Cash on delivery</option>
              <option value="upi">UPI</option>
            </select>
          </div>
          {error && <p className="error-message">{error}</p>}
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Placing order…' : 'Place order'}
          </button>
        </form>
        <div className="checkout-summary card">
          <h3>Order summary</h3>
          <ul>
            {cart.items.map((item) => (
              <li key={item.id}>
                {item.product_name} × {item.quantity} — ₹{Number(item.price * item.quantity).toLocaleString('en-IN')}
              </li>
            ))}
          </ul>
          <p className="price">Total: ₹{Number(cart.total_amount).toLocaleString('en-IN')}</p>
          <p className="weight-badge">Total weight: {cart.total_weight_grams} g</p>
        </div>
      </div>
    </div>
  );
}
