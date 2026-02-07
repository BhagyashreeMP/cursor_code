const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

function getCartSessionId() {
  let id = localStorage.getItem('cart_session');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('cart_session', id);
  }
  return id;
}

const cartHeaders = () => ({
  'Content-Type': 'application/json',
  'X-Cart-Session': getCartSessionId(),
});

export async function getCategories() {
  const r = await fetch(`${API_BASE}/api/categories`);
  if (!r.ok) throw new Error('Failed to fetch categories');
  return r.json();
}

export async function getProducts(params = {}) {
  const sp = new URLSearchParams();
  if (params.category != null) sp.set('category', params.category);
  if (params.min_price != null) sp.set('min_price', params.min_price);
  if (params.max_price != null) sp.set('max_price', params.max_price);
  if (params.search) sp.set('search', params.search);
  const url = `${API_BASE}/api/products${sp.toString() ? '?' + sp : ''}`;
  const r = await fetch(url);
  if (!r.ok) throw new Error('Failed to fetch products');
  return r.json();
}

export async function getProduct(id) {
  const r = await fetch(`${API_BASE}/api/products/${id}`);
  if (!r.ok) throw new Error('Failed to fetch product');
  return r.json();
}

export async function getCart() {
  const r = await fetch(`${API_BASE}/api/cart`, { headers: cartHeaders() });
  if (!r.ok) throw new Error('Failed to fetch cart');
  return r.json();
}

export async function addToCart(productId, quantity = 1) {
  const r = await fetch(`${API_BASE}/api/cart`, {
    method: 'POST',
    headers: cartHeaders(),
    body: JSON.stringify({ product_id: productId, quantity }),
  });
  if (!r.ok) {
    const err = await r.json().catch(() => ({}));
    throw new Error(err.detail || 'Failed to add to cart');
  }
  return r.json();
}

export async function updateCartItem(itemId, quantity) {
  const r = await fetch(`${API_BASE}/api/cart/items/${itemId}`, {
    method: 'PUT',
    headers: cartHeaders(),
    body: JSON.stringify({ quantity }),
  });
  if (!r.ok) throw new Error('Failed to update cart');
  return r.json();
}

export async function removeCartItem(itemId) {
  const r = await fetch(`${API_BASE}/api/cart/items/${itemId}`, {
    method: 'DELETE',
    headers: cartHeaders(),
  });
  if (!r.ok) throw new Error('Failed to remove item');
  return r.json();
}

export async function checkout(body) {
  const r = await fetch(`${API_BASE}/api/checkout`, {
    method: 'POST',
    headers: cartHeaders(),
    body: JSON.stringify(body),
  });
  if (!r.ok) {
    const err = await r.json().catch(() => ({}));
    throw new Error(err.detail || 'Checkout failed');
  }
  return r.json();
}

export async function getOrder(orderId) {
  const r = await fetch(`${API_BASE}/api/orders/${orderId}`);
  if (!r.ok) throw new Error('Failed to fetch order');
  return r.json();
}
