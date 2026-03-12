import { useState, useEffect } from 'react';
import API from '../utils/api';
import ProductCard from '../components/ProductCard';

const CATS = ['all','Fruits','Vegetables','Dairy','Bakery','Grains','Oils'];

export default function Shop({ navigate, search }) {
  const [products, setProducts]   = useState([]);
  const [loading,  setLoading]    = useState(true);
  const [category, setCategory]   = useState('all');
  const [sort,     setSort]       = useState('newest');
  const [total,    setTotal]      = useState(0);
  const [page,     setPage]       = useState(1);
  const LIMIT = 12;

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({
      limit: LIMIT, page,
      sort,
      ...(category !== 'all' && { category }),
      ...(search && { search }),
    });
    API.get(`/products?${params}`)
      .then((res) => { setProducts(res.data.products); setTotal(res.data.total); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [category, sort, search, page]);

  const pages = Math.ceil(total / LIMIT);

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 20px', animation: 'fadeUp 0.4s ease' }}>
      <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 36, fontWeight: 700, marginBottom: 4 }}>Fresh Groceries</h1>
      <p style={{ color: '#777', marginBottom: 28 }}>{total} products found</p>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 28, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {CATS.map((c) => (
            <button key={c} onClick={() => { setCategory(c); setPage(1); }}
              style={{
                background: category === c ? '#2d6a4f' : '#fff',
                color:      category === c ? 'white'   : '#555',
                border:     `1.5px solid ${category === c ? '#2d6a4f' : '#ddd'}`,
                cursor: 'pointer', padding: '7px 16px', borderRadius: 50, fontSize: 13, fontWeight: 500, transition: 'all 0.2s',
              }}>
              {c === 'all' ? 'All' : c}
            </button>
          ))}
        </div>
        <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }}
          style={{ padding: '8px 14px', border: '1.5px solid #ddd', borderRadius: 8, fontSize: 13, background: '#fff', outline: 'none', cursor: 'pointer' }}>
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: 80, color: '#888' }}>
          <div style={{ width: 40, height: 40, border: '3px solid #ddd', borderTopColor: '#2d6a4f', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 14px' }} />
          Loading products…
        </div>
      ) : products.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 80, color: '#888' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>🔍</div>
          <p style={{ fontSize: 18, fontWeight: 500 }}>No products found</p>
          <p style={{ fontSize: 14, marginTop: 8 }}>Try adjusting your search or filters</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 20 }}>
          {products.map((p) => <ProductCard key={p._id} product={p} navigate={navigate} />)}
        </div>
      )}

      {/* Pagination */}
      {pages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 40 }}>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button key={n} onClick={() => setPage(n)} style={{
              width: 38, height: 38, borderRadius: '50%',
              border: `1.5px solid ${page === n ? '#2d6a4f' : '#ddd'}`,
              background: page === n ? '#2d6a4f' : '#fff',
              color:      page === n ? 'white'   : '#555',
              cursor: 'pointer', fontWeight: 600, fontSize: 14,
            }}>{n}</button>
          ))}
        </div>
      )}
    </div>
  );
}
