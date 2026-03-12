import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from './Toast';

export default function ProductCard({ product, navigate }) {
  const { user }     = useAuth();
  const { addToCart } = useCart();
  const toast        = useToast();

  const price    = product.discountPrice || product.price;
  const discount = product.discountPrice
    ? Math.round((1 - product.discountPrice / product.price) * 100)
    : 0;

  const handleAdd = async () => {
    if (!user) { toast('Please login to add items to cart', 'error'); return; }
    try {
      await addToCart(product._id, 1);
      toast(`${product.name} added to cart! 🛒`);
    } catch (err) {
      toast(err.response?.data?.message || 'Failed to add', 'error');
    }
  };

  return (
    <div
      style={{
        background: '#fff', borderRadius: 16, overflow: 'hidden',
        border: '1px solid #e8e8e4', display: 'flex', flexDirection: 'column',
        transition: 'transform 0.2s, box-shadow 0.2s',
      }}
      onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(0,0,0,0.1)'; }}
      onMouseOut={(e)  => { e.currentTarget.style.transform = 'translateY(0)';    e.currentTarget.style.boxShadow = 'none'; }}
    >
      {/* Image */}
      <button onClick={() => navigate('product', product)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
        <div style={{
          background: 'linear-gradient(135deg,#f7fdf9,#e9f5ee)',
          height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 72, position: 'relative',
        }}>
          {/* If real image URL use <img>, else emoji placeholder */}
          {product.images?.[0]?.startsWith('http') ? (
            <img src={product.images[0]} alt={product.name} style={{ height: 120, objectFit: 'contain' }} />
          ) : (
            <span>🥦</span>
          )}
          {discount > 0 && (
            <span style={{ position: 'absolute', top: 10, left: 10, background: '#ef4444', color: 'white', fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 20 }}>
              -{discount}%
            </span>
          )}
          {product.isOrganic && (
            <span style={{ position: 'absolute', top: 10, right: 10, background: '#2d6a4f', color: 'white', fontSize: 10, fontWeight: 600, padding: '3px 9px', borderRadius: 20 }}>
              Organic
            </span>
          )}
        </div>
      </button>

      {/* Info */}
      <div style={{ padding: '14px 16px 16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>{product.category}</span>
        <button onClick={() => navigate('product', product)} style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', padding: 0 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: '#1a1a1a', marginBottom: 6, lineHeight: 1.3 }}>{product.name}</h3>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 10 }}>
          <span style={{ color: '#f59e0b', fontSize: 13 }}>{'★'.repeat(Math.floor(product.rating || 0))}{'☆'.repeat(5 - Math.floor(product.rating || 0))}</span>
          <span style={{ fontSize: 12, color: '#888' }}>({product.numReviews || 0})</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <span style={{ fontSize: 18, fontWeight: 700, color: '#2d6a4f' }}>₹{price}</span>
          {product.discountPrice > 0 && <span style={{ fontSize: 14, color: '#aaa', textDecoration: 'line-through' }}>₹{product.price}</span>}
          <span style={{ fontSize: 12, color: '#888', marginLeft: 'auto' }}>/{product.unit}</span>
        </div>

        <button
          onClick={handleAdd}
          disabled={product.stock === 0}
          style={{
            background: product.stock === 0 ? '#eee' : '#2d6a4f',
            color: product.stock === 0 ? '#aaa' : 'white',
            border: 'none', cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
            padding: '10px', borderRadius: 10, fontSize: 13, fontWeight: 600, marginTop: 'auto',
          }}
        >
          {product.stock === 0 ? 'Out of Stock' : '+ Add to Cart'}
        </button>
      </div>
    </div>
  );
}
