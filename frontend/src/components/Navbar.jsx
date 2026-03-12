import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from './Toast';

export default function Navbar({ navigate, search, setSearch }) {
  const { user, logout } = useAuth();
  const { itemCount }    = useCart();
  const toast            = useToast();

  const handleLogout = () => {
    logout();
    toast('Logged out successfully', 'info');
    navigate('home');
  };

  const s = {
    nav: {
      background: '#fff', borderBottom: '1px solid #e8e8e4',
      position: 'sticky', top: 0, zIndex: 1000,
      boxShadow: '0 1px 12px rgba(0,0,0,0.06)',
    },
    inner: {
      maxWidth: 1200, margin: '0 auto', padding: '0 20px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64,
    },
    logo: { background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 },
    logoText: { fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, color: '#2d6a4f' },
    searchWrap: { flex: 1, maxWidth: 440, margin: '0 20px', position: 'relative' },
    searchInput: {
      width: '100%', padding: '9px 16px 9px 42px',
      border: '1.5px solid #e0e0da', borderRadius: 50,
      fontSize: 14, outline: 'none', background: '#f7f7f5', transition: 'border 0.2s',
    },
    actions: { display: 'flex', alignItems: 'center', gap: 8 },
    btn: (primary) => ({
      background: primary ? '#2d6a4f' : 'none',
      color: primary ? 'white' : '#2d6a4f',
      border: primary ? 'none' : '1.5px solid #2d6a4f',
      cursor: 'pointer', padding: '8px 16px', borderRadius: 8,
      fontSize: 14, fontWeight: 500,
    }),
    cartBtn: {
      position: 'relative', background: 'none', border: '1.5px solid #2d6a4f',
      cursor: 'pointer', padding: '8px 14px', borderRadius: 8,
      fontSize: 14, fontWeight: 500, color: '#2d6a4f', display: 'flex', alignItems: 'center', gap: 6,
    },
    badge: {
      position: 'absolute', top: -7, right: -7,
      background: '#ef4444', color: 'white',
      width: 18, height: 18, borderRadius: '50%',
      fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center',
    },
  };

  return (
    <nav style={s.nav}>
      <div style={s.inner}>
        {/* Logo */}
        <button onClick={() => navigate('home')} style={s.logo}>
          <span style={{ fontSize: 26 }}>🛒</span>
          <span style={s.logoText}>FreshMart</span>
        </button>

        {/* Search */}
        <div style={s.searchWrap}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && navigate('shop')}
            placeholder="Search fruits, vegetables, dairy…"
            style={s.searchInput}
            onFocus={(e) => (e.target.style.borderColor = '#2d6a4f')}
            onBlur={(e)  => (e.target.style.borderColor = '#e0e0da')}
          />
          <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 16 }}>🔍</span>
        </div>

        {/* Actions */}
        <div style={s.actions}>
          <button onClick={() => navigate('shop')} style={s.btn(false)}>Shop</button>

          <button onClick={() => navigate('cart')} style={s.cartBtn}>
            🛒 Cart
            {itemCount > 0 && <span style={s.badge}>{itemCount}</span>}
          </button>

          {user ? (
            <>
              <button onClick={() => navigate('profile')} style={s.btn(true)}>
                👤 {user.name.split(' ')[0]}
              </button>
              <button onClick={handleLogout} style={{ ...s.btn(false), borderColor: '#ddd', color: '#666' }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button onClick={() => navigate('login')}    style={s.btn(false)}>Login</button>
              <button onClick={() => navigate('register')} style={s.btn(true)}>Register</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
