import { useState, useEffect } from 'react';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/Toast';

export default function ProductDetail({ product: initialProduct, navigate }) {
  const { user }       = useAuth();
  const { addToCart }  = useCart();
  const toast          = useToast();
  const [product, setProduct] = useState(initialProduct);
  const [qty,     setQty]     = useState(1);
  const [review,  setReview]  = useState({ rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);

  // Fetch full product (with reviews) from API
  useEffect(() => {
    if (initialProduct?._id) {
      API.get(`/products/${initialProduct._id}`)
        .then((res) => setProduct(res.data))
        .catch(console.error);
    }
  }, [initialProduct]);

  if (!product) return (
    <div style={{ padding: 60, textAlign: 'center' }}>
      Product not found.{' '}
      <button onClick={() => navigate('shop')} style={{ color: '#2d6a4f', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>← Back to Shop</button>
    </div>
  );

  const price    = product.discountPrice || product.price;
  const discount = product.discountPrice ? Math.round((1 - product.discountPrice / product.price) * 100) : 0;

  const handleAdd = async () => {
    if (!user) { toast('Please login to add items to cart', 'error'); return; }
    try {
      await addToCart(product._id, qty);
      toast(`${qty}× ${product.name} added to cart! 🛒`);
    } catch (err) {
      toast(err.response?.data?.message || 'Failed to add', 'error');
    }
  };

  const handleReview = async () => {
    if (!user) { toast('Please login to review', 'error'); return; }
    if (!review.comment) { toast('Please write a comment', 'error'); return; }
    setSubmitting(true);
    try {
      await API.post(`/products/${product._id}/reviews`, review);
      toast('Review submitted! ⭐');
      const res = await API.get(`/products/${product._id}`);
      setProduct(res.data);
      setReview({ rating: 5, comment: '' });
    } catch (err) {
      toast(err.response?.data?.message || 'Failed to submit review', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '40px 20px', animation: 'fadeUp 0.4s ease' }}>
      <button onClick={() => navigate('shop')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#2d6a4f', fontWeight: 500, fontSize: 14, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 6 }}>
        ← Back to Shop
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>
        {/* Image */}
        <div style={{ background: 'linear-gradient(135deg,#f7fdf9,#e9f5ee)', borderRadius: 24, height: 360, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 110, border: '1px solid #d1fae5' }}>
          {product.images?.[0]?.startsWith('http') ? (
            <img src={product.images[0]} alt={product.name} style={{ height: 280, objectFit: 'contain' }} />
          ) : '🥦'}
        </div>

        {/* Details */}
        <div>
          <span style={{ fontSize: 12, color: '#2d6a4f', textTransform: 'uppercase', letterSpacing: 1.5, fontWeight: 600 }}>{product.category}</span>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 32, fontWeight: 700, margin: '8px 0 12px', lineHeight: 1.2 }}>{product.name}</h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <span style={{ color: '#f59e0b', fontSize: 16 }}>{'★'.repeat(Math.floor(product.rating || 0))}{'☆'.repeat(5 - Math.floor(product.rating || 0))}</span>
            <span style={{ color: '#888', fontSize: 14 }}>{(product.rating || 0).toFixed(1)} · {product.numReviews || 0} reviews</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 20 }}>
            <span style={{ fontSize: 36, fontWeight: 800, color: '#2d6a4f' }}>₹{price}</span>
            {discount > 0 && (
              <>
                <span style={{ fontSize: 20, color: '#aaa', textDecoration: 'line-through' }}>₹{product.price}</span>
                <span style={{ background: '#fef2f2', color: '#ef4444', fontSize: 13, fontWeight: 700, padding: '3px 10px', borderRadius: 20 }}>{discount}% OFF</span>
              </>
            )}
          </div>

          <p style={{ color: '#555', lineHeight: 1.8, marginBottom: 20, fontSize: 15 }}>{product.description}</p>

          <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
            {product.isOrganic && <span style={{ background: '#d1fae5', color: '#065f46', fontSize: 12, fontWeight: 600, padding: '4px 12px', borderRadius: 20 }}>🌿 Organic</span>}
            <span style={{ background: '#f7f7f5', color: '#555', fontSize: 12, padding: '4px 12px', borderRadius: 20 }}>📦 Per {product.unit}</span>
            <span style={{ background: '#f7f7f5', color: product.stock > 10 ? '#555' : '#ef4444', fontSize: 12, padding: '4px 12px', borderRadius: 20 }}>
              {product.stock > 10 ? `✅ ${product.stock} in stock` : product.stock === 0 ? '❌ Out of stock' : `⚠️ Only ${product.stock} left`}
            </span>
          </div>

          {/* Qty + Add */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid #ddd', borderRadius: 10, overflow: 'hidden' }}>
              <button onClick={() => qty > 1 && setQty((q) => q - 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '10px 16px', fontSize: 18, fontWeight: 700, color: '#2d6a4f' }}>−</button>
              <span style={{ padding: '10px 20px', fontWeight: 600, borderLeft: '1px solid #eee', borderRight: '1px solid #eee' }}>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '10px 16px', fontSize: 18, fontWeight: 700, color: '#2d6a4f' }}>+</button>
            </div>
            <button onClick={handleAdd} disabled={product.stock === 0}
              style={{ flex: 1, background: product.stock === 0 ? '#eee' : '#2d6a4f', color: product.stock === 0 ? '#aaa' : 'white', border: 'none', cursor: product.stock === 0 ? 'not-allowed' : 'pointer', padding: '12px 24px', borderRadius: 12, fontSize: 15, fontWeight: 600 }}>
              {product.stock === 0 ? 'Out of Stock' : `Add to Cart — ₹${(price * qty).toFixed(0)}`}
            </button>
          </div>
          {product.brand && <p style={{ fontSize: 13, color: '#888' }}>Brand: <strong style={{ color: '#444' }}>{product.brand}</strong></p>}
        </div>
      </div>

      {/* Reviews */}
      <div style={{ marginTop: 56 }}>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 26, fontWeight: 700, marginBottom: 24 }}>Customer Reviews ({product.numReviews || 0})</h2>

        {/* Write review */}
        {user && (
          <div style={{ background: '#f7fdf9', borderRadius: 16, padding: 24, border: '1px solid #d1fae5', marginBottom: 28 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 14 }}>Write a Review</h3>
            <div style={{ marginBottom: 12 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#444', display: 'block', marginBottom: 6 }}>Rating</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {[1,2,3,4,5].map((r) => (
                  <button key={r} onClick={() => setReview((rev) => ({ ...rev, rating: r }))}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 24, color: r <= review.rating ? '#f59e0b' : '#ddd' }}>★</button>
                ))}
              </div>
            </div>
            <textarea
              value={review.comment}
              onChange={(e) => setReview((rev) => ({ ...rev, comment: e.target.value }))}
              placeholder="Share your experience with this product…"
              rows={3}
              style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #ddd', borderRadius: 10, fontSize: 14, outline: 'none', resize: 'vertical' }}
              onFocus={(e) => (e.target.style.borderColor = '#2d6a4f')}
              onBlur={(e)  => (e.target.style.borderColor = '#ddd')}
            />
            <button onClick={handleReview} disabled={submitting}
              style={{ marginTop: 12, background: submitting ? '#aaa' : '#2d6a4f', color: 'white', border: 'none', cursor: submitting ? 'not-allowed' : 'pointer', padding: '10px 24px', borderRadius: 10, fontSize: 14, fontWeight: 600 }}>
              {submitting ? 'Submitting…' : 'Submit Review'}
            </button>
          </div>
        )}

        {/* List */}
        {(product.reviews || []).length === 0 ? (
          <p style={{ color: '#888', fontSize: 15 }}>No reviews yet. Be the first to review!</p>
        ) : (
          (product.reviews || []).map((r, i) => (
            <div key={i} style={{ borderBottom: '1px solid #eee', paddingBottom: 18, marginBottom: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <p style={{ fontWeight: 600, fontSize: 15 }}>{r.name}</p>
                  <span style={{ color: '#f59e0b', fontSize: 14 }}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                </div>
                <span style={{ fontSize: 12, color: '#aaa' }}>{new Date(r.createdAt).toLocaleDateString('en-IN')}</span>
              </div>
              <p style={{ color: '#555', fontSize: 14, marginTop: 8, lineHeight: 1.7 }}>{r.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
