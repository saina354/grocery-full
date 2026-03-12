import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from './Toast';

export default function ProductCard({ product, navigate }) {
  const { user }      = useAuth();
  const { addToCart } = useCart();
  const toast         = useToast();

  const price    = product.discountPrice > 0 ? product.discountPrice : product.price;
  const discount = product.discountPrice > 0
    ? Math.round((1 - product.discountPrice / product.price) * 100)
    : 0;

  const handleAdd = async () => {
    if (!user) {
      toast('Please login to add items to cart', 'error');
      return;
    }
    try {
      await addToCart(product._id, 1);
      toast(`${product.name} added to cart! 🛒`, 'success');
    } catch (err) {
      toast(err.response?.data?.message || 'Failed to add', 'error');
    }
  };

  return (
    <div
      style={{
        background: '#fff',
        borderRadius: 16,
        overflow: 'hidden',
        border: '1px solid #e8e8e4',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s, box-shadow 0.2s',
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 8px 28px rgba(0,0,0,0.10)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >

      {/* ── IMAGE ───────────────────────────────────── */}
      <div
        onClick={() => navigate('product', product)}
        style={{
          position: 'relative',
          height: 180,
          overflow: 'hidden',
          background: '#f7fdf9',
          cursor: 'pointer',
        }}
      >
        <img
          src={
            product.images && product.images.length > 0
              ? product.images[0]
              : `https://placehold.co/300x180/e9f5ee/2d6a4f?text=${encodeURIComponent(product.name)}`
          }
          alt={product.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = `https://placehold.co/300x180/e9f5ee/2d6a4f?text=${encodeURIComponent(product.name)}`;
          }}
        />

        {/* Discount Badge */}
        {discount > 0 && (
          <span style={{
            position: 'absolute', top: 10, left: 10,
            background: '#ef4444', color: '#fff',
            fontSize: 11, fontWeight: 700,
            padding: '3px 9px', borderRadius: 20,
          }}>
            -{discount}%
          </span>
        )}

        {/* Organic Badge */}
        {product.isOrganic && (
          <span style={{
            position: 'absolute', top: 10, right: 10,
            background: '#2d6a4f', color: '#fff',
            fontSize: 10, fontWeight: 600,
            padding: '3px 9px', borderRadius: 20,
          }}>
            🌿 Organic
          </span>
        )}

        {/* Out of Stock Overlay */}
        {product.stock === 0 && (
          <div style={{
            position: 'absolute', inset: 0,
            background: 'rgba(0,0,0,0.45)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{
              background: '#fff', color: '#333',
              fontWeight: 700, fontSize: 13,
              padding: '6px 16px', borderRadius: 20,
            }}>
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* ── INFO ────────────────────────────────────── */}
      <div style={{
        padding: '14px 16px 16px',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
      }}>

        {/* Category */}
        <span style={{
          fontSize: 11, color: '#888',
          textTransform: 'uppercase', letterSpacing: 1,
        }}>
          {product.category}
        </span>

        {/* Name */}
        <h3
          onClick={() => navigate('product', product)}
          style={{
            fontSize: 15, fontWeight: 600,
            color: '#1a1a1a', margin: 0,
            lineHeight: 1.3, cursor: 'pointer',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {product.name}
        </h3>

        {/* Rating */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ color: '#f59e0b', fontSize: 13 }}>
            {'★'.repeat(Math.floor(product.rating || 0))}
            {'☆'.repeat(5 - Math.floor(product.rating || 0))}
          </span>
          <span style={{ fontSize: 12, color: '#888' }}>
            ({product.numReviews || 0})
          </span>
        </div>

        {/* Price */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }}>
          <span style={{ fontSize: 18, fontWeight: 700, color: '#2d6a4f' }}>
            ₹{price}
          </span>
          {product.discountPrice > 0 && (
            <span style={{ fontSize: 13, color: '#bbb', textDecoration: 'line-through' }}>
              ₹{product.price}
            </span>
          )}
          <span style={{ fontSize: 12, color: '#999', marginLeft: 'auto' }}>
            /{product.unit}
          </span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAdd}
          disabled={product.stock === 0}
          style={{
            marginTop: 8,
            background: product.stock === 0 ? '#f3f4f6' : '#2d6a4f',
            color:      product.stock === 0 ? '#aaa'     : '#fff',
            border: 'none',
            cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
            padding: '10px 0',
            borderRadius: 10,
            fontSize: 14,
            fontWeight: 600,
            transition: 'background 0.2s',
          }}
          onMouseOver={(e) => {
            if (product.stock > 0) e.currentTarget.style.background = '#1b4332';
          }}
          onMouseOut={(e) => {
            if (product.stock > 0) e.currentTarget.style.background = '#2d6a4f';
          }}
        >
          {product.stock === 0 ? 'Out of Stock' : '+ Add to Cart'}
        </button>

      </div>
    </div>
  );
}

