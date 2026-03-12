import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/Toast';

export default function Cart({ navigate }) {
  const { user }                          = useAuth();
  const { cart, updateQuantity, removeItem, loading } = useCart();
  const toast                             = useToast();

  if (!user) return (
    <div style={{ maxWidth: 500, margin: '80px auto', padding: '0 20px', textAlign: 'center' }}>
      <div style={{ fontSize: 60, marginBottom: 16 }}>🔐</div>
      <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, marginBottom: 12 }}>Login to View Cart</h2>
      <button onClick={() => navigate('login')} style={{ background: '#2d6a4f', color: 'white', border: 'none', cursor: 'pointer', padding: '12px 30px', borderRadius: 50, fontSize: 15, fontWeight: 600 }}>Login</button>
    </div>
  );

  const items = cart.items || [];

  if (loading) return (
    <div style={{ textAlign: 'center', padding: 80, color: '#888' }}>
      <div style={{ width: 36, height: 36, border: '3px solid #ddd', borderTopColor: '#2d6a4f', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 12px' }} />
      Loading cart…
    </div>
  );

  if (items.length === 0) return (
    <div style={{ maxWidth: 500, margin: '80px auto', padding: '0 20px', textAlign: 'center', animation: 'fadeUp 0.4s ease' }}>
      <div style={{ fontSize: 72, marginBottom: 16 }}>🛒</div>
      <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, marginBottom: 12 }}>Your Cart is Empty</h2>
      <p style={{ color: '#777', marginBottom: 28, fontSize: 15 }}>Looks like you haven't added anything yet!</p>
      <button onClick={() => navigate('shop')} style={{ background: '#2d6a4f', color: 'white', border: 'none', cursor: 'pointer', padding: '14px 32px', borderRadius: 50, fontSize: 15, fontWeight: 600 }}>Start Shopping</button>
    </div>
  );

  const subtotal = cart.totalPrice || 0;
  const tax      = Number((subtotal * 0.05).toFixed(2));
  const shipping = subtotal > 500 ? 0 : 49;
  const total    = subtotal + tax + shipping;

  const handleUpdate = async (productId, qty) => {
    try { await updateQuantity(productId, qty); }
    catch (err) { toast(err.response?.data?.message || 'Update failed', 'error'); }
  };

  const handleRemove = async (productId) => {
    try { await removeItem(productId); toast('Item removed', 'info'); }
    catch (err) { toast('Remove failed', 'error'); }
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 20px', animation: 'fadeUp 0.4s ease' }}>
      <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 36, fontWeight: 700, marginBottom: 28 }}>Your Cart ({items.length} items)</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, alignItems: 'start' }}>
        {/* Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {items.map((item) => {
            const prod  = item.product;
            const price = item.price;
            return (
              <div key={item._id} style={{ background: '#fff', borderRadius: 16, padding: '16px 20px', border: '1px solid #e8e8e4', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                <div style={{ width: 60, height: 60, background: '#f7fdf9', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, flexShrink: 0 }}>
                  {prod.images?.[0]?.startsWith('http') ? <img src={prod.images[0]} alt={prod.name} style={{ height: 50, objectFit: 'contain' }} /> : '🥦'}
                </div>
                <div style={{ flex: 1, minWidth: 140 }}>
                  <p style={{ fontWeight: 600, marginBottom: 2, fontSize: 15 }}>{prod.name}</p>
                  <p style={{ color: '#888', fontSize: 13 }}>{prod.category} · per {prod.unit}</p>
                  <p style={{ color: '#2d6a4f', fontWeight: 700, marginTop: 4 }}>₹{price}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid #eee', borderRadius: 8, overflow: 'hidden' }}>
                  <button onClick={() => handleUpdate(prod._id, item.quantity - 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px 12px', fontSize: 16, fontWeight: 700, color: '#2d6a4f' }}>−</button>
                  <span style={{ padding: '6px 14px', borderLeft: '1px solid #eee', borderRight: '1px solid #eee', fontWeight: 600 }}>{item.quantity}</span>
                  <button onClick={() => handleUpdate(prod._id, item.quantity + 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px 12px', fontSize: 16, fontWeight: 700, color: '#2d6a4f' }}>+</button>
                </div>
                <div style={{ textAlign: 'right', minWidth: 80 }}>
                  <p style={{ fontWeight: 700 }}>₹{(price * item.quantity).toFixed(0)}</p>
                  <button onClick={() => handleRemove(prod._id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', fontSize: 12, fontWeight: 500, marginTop: 4 }}>Remove</button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #e8e8e4', position: 'sticky', top: 80 }}>
          <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, marginBottom: 20 }}>Order Summary</h3>
          {[['Subtotal', `₹${subtotal.toFixed(0)}`], ['GST (5%)', `₹${tax}`], ['Shipping', shipping === 0 ? 'FREE' : `₹${shipping}`]].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 14, color: '#666' }}>
              <span>{k}</span>
              <span style={{ color: v === 'FREE' ? '#2d6a4f' : undefined, fontWeight: v === 'FREE' ? 600 : undefined }}>{v}</span>
            </div>
          ))}
          <div style={{ borderTop: '1.5px solid #eee', paddingTop: 16, marginTop: 4, display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 18 }}>
            <span>Total</span><span style={{ color: '#2d6a4f' }}>₹{total.toFixed(0)}</span>
          </div>
          {subtotal < 500 && (
            <p style={{ fontSize: 12, color: '#2d6a4f', marginTop: 10, background: '#d1fae5', padding: '8px 12px', borderRadius: 8 }}>
              Add ₹{(500 - subtotal).toFixed(0)} more for FREE delivery!
            </p>
          )}
          <button onClick={() => navigate('checkout')} style={{ width: '100%', background: '#2d6a4f', color: 'white', border: 'none', cursor: 'pointer', padding: 14, borderRadius: 12, fontSize: 15, fontWeight: 600, marginTop: 20 }}>
            Proceed to Checkout →
          </button>
          <button onClick={() => navigate('shop')} style={{ width: '100%', background: 'none', border: '1.5px solid #ddd', cursor: 'pointer', padding: 12, borderRadius: 12, fontSize: 14, fontWeight: 500, color: '#555', marginTop: 10 }}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
