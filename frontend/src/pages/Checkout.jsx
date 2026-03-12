import { useState } from 'react';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/Toast';

export default function Checkout({ navigate }) {
  const { user }    = useAuth();
  const { cart, fetchCart } = useCart();
  const toast       = useToast();
  const [loading,   setLoading]   = useState(false);
  const [placed,    setPlaced]    = useState(false);
  const [orderId,   setOrderId]   = useState('');
  const [form, setForm] = useState({
    fullName: user?.name || '',
    phone:    user?.phone || '',
    street:   user?.address?.street  || '',
    city:     user?.address?.city    || '',
    state:    user?.address?.state   || '',
    pincode:  user?.address?.pincode || '',
    paymentMethod: 'COD',
  });

  if (!user) { navigate('login'); return null; }

  const items    = cart.items || [];
  const subtotal = cart.totalPrice || 0;
  const tax      = Number((subtotal * 0.05).toFixed(2));
  const shipping = subtotal > 500 ? 0 : 49;
  const total    = subtotal + tax + shipping;

  const handleSubmit = async () => {
    const { fullName, phone, street, city, state, pincode } = form;
    if (!fullName || !phone || !street || !city || !state || !pincode) {
      toast('Please fill all address fields', 'error'); return;
    }
    setLoading(true);
    try {
      const res = await API.post('/orders', {
        shippingAddress: { fullName, phone, street, city, state, pincode },
        paymentMethod:   form.paymentMethod,
      });
      setOrderId(res.data._id);
      setPlaced(true);
      await fetchCart();
      toast('Order placed successfully! 🎉');
    } catch (err) {
      toast(err.response?.data?.message || 'Order failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (placed) return (
    <div style={{ maxWidth: 520, margin: '60px auto', padding: '40px 20px', textAlign: 'center', animation: 'fadeUp 0.5s ease' }}>
      <div style={{ fontSize: 80, marginBottom: 16 }}>🎉</div>
      <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 32, fontWeight: 700, color: '#2d6a4f', marginBottom: 12 }}>Order Placed!</h2>
      <p style={{ color: '#666', fontSize: 16, marginBottom: 8 }}>Order ID: <strong>#{orderId.slice(-8).toUpperCase()}</strong></p>
      <p style={{ color: '#777', fontSize: 15, lineHeight: 1.7, marginBottom: 28 }}>
        Your order has been confirmed and is being prepared. Expected delivery within 2–4 hours.
      </p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        <button onClick={() => navigate('orders')} style={{ background: '#2d6a4f', color: 'white', border: 'none', cursor: 'pointer', padding: '12px 28px', borderRadius: 50, fontSize: 14, fontWeight: 600 }}>Track Orders</button>
        <button onClick={() => navigate('shop')}   style={{ background: 'none', border: '1.5px solid #2d6a4f', cursor: 'pointer', padding: '12px 28px', borderRadius: 50, fontSize: 14, fontWeight: 500, color: '#2d6a4f' }}>Shop More</button>
      </div>
    </div>
  );

  const Field = ({ label, field, type = 'text', placeholder = '' }) => (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 }}>{label}</label>
      <input type={type} value={form[field]} placeholder={placeholder}
        onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
        style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #ddd', borderRadius: 10, fontSize: 14, outline: 'none' }}
        onFocus={(e) => (e.target.style.borderColor = '#2d6a4f')}
        onBlur={(e)  => (e.target.style.borderColor = '#ddd')}
      />
    </div>
  );

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '32px 20px', animation: 'fadeUp 0.4s ease' }}>
      <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 36, fontWeight: 700, marginBottom: 28 }}>Checkout</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, alignItems: 'start' }}>
        <div>
          {/* Address */}
          <div style={{ background: '#fff', borderRadius: 16, padding: 28, border: '1px solid #e8e8e4', marginBottom: 20 }}>
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Delivery Address</h3>
            <Field label="Full Name *"     field="fullName" placeholder="John Doe" />
            <Field label="Phone Number *"  field="phone"    type="tel" placeholder="+91 98765 43210" />
            <Field label="Street Address *" field="street"  placeholder="123, MG Road, Apt 4B" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <Field label="City *"    field="city"    placeholder="Mumbai" />
              <Field label="State *"   field="state"   placeholder="Maharashtra" />
            </div>
            <Field label="Pincode *" field="pincode" placeholder="400001" />
          </div>

          {/* Payment */}
          <div style={{ background: '#fff', borderRadius: 16, padding: 28, border: '1px solid #e8e8e4' }}>
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Payment Method</h3>
            {[['COD','💵','Cash on Delivery','Pay when your order arrives'],['Online','💳','Pay Online','UPI, Cards, Net Banking']].map(([val, icon, title, sub]) => (
              <div key={val} onClick={() => setForm((f) => ({ ...f, paymentMethod: val }))}
                style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', border: `2px solid ${form.paymentMethod === val ? '#2d6a4f' : '#eee'}`, borderRadius: 12, marginBottom: 10, cursor: 'pointer', background: form.paymentMethod === val ? '#f0fdf4' : '#fff', transition: 'all 0.2s' }}>
                <span style={{ fontSize: 24 }}>{icon}</span>
                <div>
                  <p style={{ fontWeight: 600, fontSize: 14 }}>{title}</p>
                  <p style={{ fontSize: 12, color: '#888', marginTop: 1 }}>{sub}</p>
                </div>
                <div style={{ marginLeft: 'auto', width: 20, height: 20, borderRadius: '50%', border: `2px solid ${form.paymentMethod === val ? '#2d6a4f' : '#ddd'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {form.paymentMethod === val && <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#2d6a4f' }} />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #e8e8e4', position: 'sticky', top: 80 }}>
          <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Order ({items.length} items)</h3>
          {items.slice(0, 4).map((item) => (
            <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13, color: '#555' }}>
              <span>{item.product.name} ×{item.quantity}</span>
              <span style={{ fontWeight: 500 }}>₹{(item.price * item.quantity).toFixed(0)}</span>
            </div>
          ))}
          {items.length > 4 && <p style={{ fontSize: 12, color: '#888', marginBottom: 8 }}>+{items.length - 4} more items</p>}
          <div style={{ borderTop: '1px solid #eee', paddingTop: 12, marginTop: 8 }}>
            {[['Subtotal', `₹${subtotal.toFixed(0)}`], ['GST (5%)', `₹${tax}`], ['Shipping', shipping === 0 ? 'FREE' : `₹${shipping}`]].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13, color: '#666' }}>
                <span>{k}</span><span>{v}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 17, borderTop: '1px solid #eee', paddingTop: 12, marginTop: 4 }}>
              <span>Total</span><span style={{ color: '#2d6a4f' }}>₹{total.toFixed(0)}</span>
            </div>
          </div>
          <button onClick={handleSubmit} disabled={loading}
            style={{ width: '100%', background: loading ? '#ccc' : '#2d6a4f', color: 'white', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', padding: 14, borderRadius: 12, fontSize: 15, fontWeight: 600, marginTop: 16 }}>
            {loading ? 'Placing Order…' : `Place Order — ₹${total.toFixed(0)}`}
          </button>
        </div>
      </div>
    </div>
  );
}
