import { useParams, useLocation, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getOrder } from '../lib/api';

export default function OrderConfirm() {
  const { orderId } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(location.state?.order || null);

  useEffect(() => {
    if (!order && orderId) {
      getOrder(orderId).then(setOrder).catch(() => setOrder(null));
    }
  }, [orderId, order]);

  if (!order) {
    return (
      <div className="container page-section">
        <p>Loading order…</p>
      </div>
    );
  }

  return (
    <div className="page-section">
      <div className="container confirm-inner">
        <div className="confirm-icon">✓</div>
        <h1 className="section-title">Thank you for your order</h1>
        <p className="confirm-order-num">Order number: <strong>{order.order_number}</strong></p>
        <p className="confirm-email">
          A confirmation has been sent to <strong>{order.customer_email}</strong>.
        </p>
        <div className="card confirm-summary">
          <h3>Order summary</h3>
          <p><strong>Shipping to:</strong> {order.shipping_address}, {order.city}</p>
          <ul>
            {order.items.map((item, i) => (
              <li key={i}>
                {item.product_name} × {item.quantity} — {item.weight_grams} g — ₹{Number(item.subtotal).toLocaleString('en-IN')}
              </li>
            ))}
          </ul>
          <p className="price">Total: ₹{Number(order.total_amount).toLocaleString('en-IN')}</p>
        </div>
        <Link to="/products" className="btn btn-primary">Continue shopping</Link>
      </div>
    </div>
  );
}
