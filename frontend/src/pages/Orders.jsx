import { useState, useEffect } from 'react';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';

const STATUS_COLOR = {
  Pending:    '#f59e0b',
  Processing: '#3b82f6',
  Shipped:    '#8b5cf6',
  Delivered:  '#22c55e',
  Cancelled:  '#ef4444',
};

export default function Orders({ navigate }) {
  const { user }            = useAuth();
  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!user) return;
    API.get('/orders/my')
      .then((res) => setOrders(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) return (
    <div style={{ maxWidth: 500, margin: '80px auto', padding: '0 20px', textAlign: 'center' }}>
      <div style={{ fontSize: 60, marginBottom: 16 }}>🔐</div>
      <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, marginBottom: 12 }}>Login to View Orders</h2>
      <button onClick={() => navigate('login')} style={{ background: '#2d6a4f', color: 'white', border: 'none', cursor: 'pointer', padding: '12px 30px', borderRadius: 50, fontSize: 15, fontWeight: 600 }}>Login</button>
    </div>
  );

  if (loading) return (
    <div style={{ textAlign: 'center', padding: 80, color: '#888' }}>
      <div style={{ width: 36, height: 36, border: '3px solid #ddd', borderTopColor: '#2d6a4f', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 12px' }} />
      Loading orders…
    </div>
  );

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '32px 20px', animation: 'fadeUp 0.4s ease' }}>
      <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 36, fontWeight: 700, marginBottom: 28 }}>My Orders</h1>

      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 80, color: '#888' }}>
          <div style={{ fontSize: 60, marginBottom: 16 }}>📦</div>
          <p style={{ fontSize: 18, fontWeight: 500 }}>No orders yet</p>
          <p style={{ fontSize: 14, marginTop: 8, marginBottom: 24 }}>Start shopping to place your first order!</p>
          <button onClick={() => navigate('shop')} style={{ background: '#2d6a4f', color: 'white', border: 'none', cursor: 'pointer', padding: '12px 28px', borderRadius: 50, fontSize: 14, fontWeight: 600 }}>Shop Now</button>
        </div>
      ) : orders.map((order) => (
        <div key={order._id} style={{ background: '#fff', borderRadius: 16, padding: '20px 24px', border: '1px solid #e8e8e4', marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
            <div>
              <p style={{ fontWeight: 700, fontSize: 15 }}>Order #{order._id.slice(-8).toUpperCase()}</p>
              <p style={{ color: '#888', fontSize: 13, marginTop: 2 }}>
                {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ background: `${STATUS_COLOR[order.status]}22`, color: STATUS_COLOR[order.status], fontSize: 13, fontWeight: 600, padding: '4px 14px', borderRadius: 20 }}>
                {order.status}
              </span>
              <span style={{ fontWeight: 700, color: '#2d6a4f', fontSize: 16 }}>₹{order.totalPrice}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
            {order.orderItems.map((item, i) => (
              <span key={i} style={{ background: '#f7f7f5', padding: '5px 12px', borderRadius: 8, fontSize: 13 }}>
                {item.name} ×{item.quantity}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ fontSize: 13, color: '#888' }}>
              📍 {order.shippingAddress.city}, {order.shippingAddress.state}
            </span>
            <span style={{ fontSize: 13, color: '#888' }}>
              💳 {order.paymentMethod}
            </span>
            <button onClick={() => setSelected(selected === order._id ? null : order._id)}
              style={{ marginLeft: 'auto', background: 'none', border: '1.5px solid #ddd', cursor: 'pointer', padding: '6px 16px', borderRadius: 8, fontSize: 13, color: '#555' }}>
              {selected === order._id ? 'Hide Details' : 'View Details'}
            </button>
          </div>

          {/* Expanded detail */}
          {selected === order._id && (
            <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid #eee' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 8 }}>Items</p>
                  {order.orderItems.map((item, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#555', marginBottom: 4 }}>
                      <span>{item.name} ×{item.quantity}</span>
                      <span>₹{(item.price * item.quantity).toFixed(0)}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 8 }}>Delivery Address</p>
                  <p style={{ fontSize: 13, color: '#555', lineHeight: 1.7 }}>
                    {order.shippingAddress.fullName}<br />
                    {order.shippingAddress.street}<br />
                    {order.shippingAddress.city}, {order.shippingAddress.state} – {order.shippingAddress.pincode}<br />
                    📞 {order.shippingAddress.phone}
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, paddingTop: 12, borderTop: '1px solid #eee', fontSize: 13, color: '#666', flexWrap: 'wrap', gap: 8 }}>
                <span>Items: ₹{order.itemsPrice} &nbsp;|&nbsp; Tax: ₹{order.taxPrice} &nbsp;|&nbsp; Shipping: {order.shippingPrice === 0 ? 'FREE' : `₹${order.shippingPrice}`}</span>
                <strong style={{ color: '#2d6a4f' }}>Total: ₹{order.totalPrice}</strong>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
