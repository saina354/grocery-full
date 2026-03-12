import { useState, useEffect } from 'react';
import API from '../utils/api';
import ProductCard from '../components/ProductCard';

const CATEGORIES = [
  { name: 'Fruits',     icon: '🍎', bg: '#fef3c7', border: '#fcd34d' },
  { name: 'Vegetables', icon: '🥦', bg: '#d1fae5', border: '#6ee7b7' },
  { name: 'Dairy',      icon: '🥛', bg: '#eff6ff', border: '#93c5fd' },
  { name: 'Bakery',     icon: '🍞', bg: '#fff7ed', border: '#fdba74' },
  { name: 'Grains',     icon: '🌾', bg: '#fdf4ff', border: '#e9d5ff' },
  { name: 'Oils',       icon: '🫒', bg: '#ecfdf5', border: '#6ee7b7' },
];

export default function Home({ navigate }) {
  const [featured, setFeatured] = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    API.get('/products?featured=true&limit=4')
      .then((res) => setFeatured(res.data.products))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ animation: 'fadeUp 0.5s ease' }}>

      {/* ── Hero ──────────────────────────────────────────────── */}
      <div style={{
        background: 'linear-gradient(135deg,#1b4332 0%,#2d6a4f 55%,#40916c 100%)',
        color: 'white', padding: '90px 20px', textAlign: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '36px 36px' }} />
        <div style={{ position: 'relative', maxWidth: 700, margin: '0 auto' }}>
          <p style={{ fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', opacity: 0.65, marginBottom: 18 }}>
            Fresh · Organic · Delivered Same Day
          </p>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(36px,6vw,64px)', fontWeight: 700, lineHeight: 1.15, marginBottom: 22 }}>
            Nature's Best,<br />At Your Door 🌿
          </h1>
          <p style={{ fontSize: 17, opacity: 0.82, marginBottom: 38, maxWidth: 480, margin: '0 auto 38px' }}>
            Handpicked fresh produce, dairy, and pantry essentials delivered from local farms straight to your kitchen.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('shop')} style={{
              background: '#fff', color: '#2d6a4f', border: 'none', cursor: 'pointer',
              padding: '14px 34px', borderRadius: 50, fontSize: 16, fontWeight: 700,
            }}>Shop Now →</button>
            <button onClick={() => navigate('register')} style={{
              background: 'transparent', color: '#fff',
              border: '2px solid rgba(255,255,255,0.55)', cursor: 'pointer',
              padding: '14px 34px', borderRadius: 50, fontSize: 16, fontWeight: 500,
            }}>Get Started Free</button>
          </div>
        </div>
      </div>

      {/* ── Trust bar ─────────────────────────────────────────── */}
      <div style={{ background: '#fff', borderBottom: '1px solid #eee', padding: '26px 20px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'flex', justifyContent: 'center', gap: 'clamp(20px,5vw,90px)', flexWrap: 'wrap' }}>
          {[['🌿','100% Organic','Certified products'],['🚚','Free Delivery','Orders above ₹500'],['✅','Quality Assured','Farm-fresh daily'],['💳','Secure Payment','100% safe checkout']].map(([icon,t,s]) => (
            <div key={t} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 26, marginBottom: 5 }}>{icon}</div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{t}</div>
              <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{s}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Categories ────────────────────────────────────────── */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 20px' }}>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 32, fontWeight: 700, textAlign: 'center', marginBottom: 8 }}>Shop by Category</h2>
        <p style={{ textAlign: 'center', color: '#777', marginBottom: 36, fontSize: 15 }}>Find exactly what you're looking for</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))', gap: 16 }}>
          {CATEGORIES.map((cat) => (
            <button key={cat.name} onClick={() => navigate('shop')}
              style={{ background: cat.bg, border: `2px solid ${cat.border}`, borderRadius: 16, padding: '24px 16px', cursor: 'pointer', textAlign: 'center', transition: 'transform 0.2s,box-shadow 0.2s' }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)'; }}
              onMouseOut={(e)  => { e.currentTarget.style.transform = 'translateY(0)';    e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ fontSize: 36, marginBottom: 8 }}>{cat.icon}</div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{cat.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* ── Featured ──────────────────────────────────────────── */}
      <div style={{ background: '#f7f7f5', padding: '60px 20px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 32, fontWeight: 700, marginBottom: 4 }}>Featured Products</h2>
              <p style={{ color: '#777', fontSize: 15 }}>Handpicked favourites this season</p>
            </div>
            <button onClick={() => navigate('shop')} style={{ background: '#2d6a4f', color: 'white', border: 'none', cursor: 'pointer', padding: '10px 26px', borderRadius: 50, fontSize: 14, fontWeight: 500 }}>View All</button>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: 60, color: '#888' }}>
              <div style={{ width: 36, height: 36, border: '3px solid #ddd', borderTopColor: '#2d6a4f', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 12px' }} />
              Loading products…
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))', gap: 20 }}>
              {featured.map((p) => <ProductCard key={p._id} product={p} navigate={navigate} />)}
            </div>
          )}
        </div>
      </div>

      {/* ── CTA Banner ────────────────────────────────────────── */}
      <div style={{ background: 'linear-gradient(120deg,#e9f5ee,#d1fae5)', padding: '60px 20px' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(24px,4vw,40px)', fontWeight: 700, color: '#1b4332', marginBottom: 16 }}>
            🌱 Fresh, Organic &amp; Delivered Daily
          </h2>
          <p style={{ color: '#2d6a4f', fontSize: 16, marginBottom: 30, maxWidth: 460, margin: '0 auto 30px' }}>
            Join thousands of happy customers who trust FreshMart. First order gets 10% off!
          </p>
          <button onClick={() => navigate('register')} style={{ background: '#2d6a4f', color: 'white', border: 'none', cursor: 'pointer', padding: '14px 38px', borderRadius: 50, fontSize: 16, fontWeight: 600 }}>
            Start Shopping Free →
          </button>
        </div>
      </div>
    </div>
  );
}
