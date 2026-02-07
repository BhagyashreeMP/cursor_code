import { useEffect, useState } from 'react';
import { getProducts, getCategories } from '../lib/api';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    min_price: '',
    max_price: '',
    search: '',
  });

  const load = () => {
    setLoading(true);
    const params = {};
    if (filters.category) params.category = Number(filters.category);
    if (filters.min_price) params.min_price = Number(filters.min_price);
    if (filters.max_price) params.max_price = Number(filters.max_price);
    if (filters.search) params.search = filters.search;
    getProducts(params)
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    getCategories().then(setCategories).catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    load();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    load();
  };

  return (
    <div className="page-section">
      <div className="container">
        <h1 className="section-title">Browse Collection</h1>

        <form className="filters-bar" onSubmit={handleSearch}>
          <input
            type="search"
            placeholder="Search by name or description…"
            value={filters.search}
            onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
            className="filter-search"
          />
          <select
            value={filters.category}
            onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Min price"
            min="0"
            step="50"
            value={filters.min_price}
            onChange={(e) => setFilters((f) => ({ ...f, min_price: e.target.value }))}
          />
          <input
            type="number"
            placeholder="Max price"
            min="0"
            step="50"
            value={filters.max_price}
            onChange={(e) => setFilters((f) => ({ ...f, max_price: e.target.value }))}
          />
          <button type="submit" className="btn btn-primary">Apply</button>
        </form>

        {loading ? (
          <p style={{ textAlign: 'center', padding: '2rem' }}>Loading…</p>
        ) : products.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--color-ink-muted)', padding: '2rem' }}>
            No pieces match your filters.
          </p>
        ) : (
          <div className="product-grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
