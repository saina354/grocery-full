import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';

export default function Login({ navigate }) {
  const { login }  = useAuth();
  const toast      = useToast();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!form.email || !form.password) { toast('Please fill all fields', 'error'); return; }
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast(`Welcome back, ${user.name}! 🎉`);
      navigate('home');
    } catch (err) {
      toast(err.response?.data?.message || 'Login failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', animation: 'fadeUp 0.4s ease' }}>
      <div style={{ background: '#fff', borderRadius: 24, padding: '44px 40px', width: '100%', maxWidth: 440, border: '1px solid #e8e8e4', boxShadow: '0 8px 40px rgba(0,0,0,0.08)' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 42, marginBottom: 10 }}>🛒</div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 700 }}>Welcome Back</h2>
          <p style={{ color: '#888', marginTop: 6, fontSize: 14 }}>Sign in to your FreshMart account</p>
        </div>

        {[['Email Address', 'email', 'email', 'you@example.com'], ['Password', 'password', 'password', '••••••••']].map(([label, field, type, ph]) => (
          <div key={field} style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 }}>{label}</label>
            <input type={type} value={form[field]} placeholder={ph}
              onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              style={{ width: '100%', padding: '12px 14px', border: '1.5px solid #ddd', borderRadius: 10, fontSize: 14, outline: 'none', transition: 'border 0.2s' }}
              onFocus={(e) => (e.target.style.borderColor = '#2d6a4f')}
              onBlur={(e)  => (e.target.style.borderColor = '#ddd')}
            />
          </div>
        ))}

        <button onClick={handleLogin} disabled={loading}
          style={{ width: '100%', background: loading ? '#ccc' : '#2d6a4f', color: 'white', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', padding: '13px', borderRadius: 12, fontSize: 15, fontWeight: 600, marginTop: 8, transition: 'background 0.2s' }}>
          {loading ? 'Signing in…' : 'Sign In'}
        </button>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: '#888' }}>
          Don't have an account?{' '}
          <button onClick={() => navigate('register')} style={{ color: '#2d6a4f', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>Register free</button>
        </p>
      </div>
    </div>
  );
}
