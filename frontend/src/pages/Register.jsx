import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';

export default function Register({ navigate }) {
  const { register } = useAuth();
  const toast        = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    const { name, email, password, confirm } = form;
    if (!name || !email || !password)  { toast('Please fill required fields', 'error'); return; }
    if (password !== confirm)           { toast('Passwords do not match', 'error'); return; }
    if (password.length < 6)            { toast('Password must be 6+ characters', 'error'); return; }
    setLoading(true);
    try {
      const user = await register(name, email, password, form.phone);
      toast(`Welcome to FreshMart, ${user.name}! 🎉`);
      navigate('home');
    } catch (err) {
      toast(err.response?.data?.message || 'Registration failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    ['Full Name *',        'name',     'text',     'John Doe'],
    ['Email Address *',    'email',    'email',    'you@example.com'],
    ['Phone Number',       'phone',    'tel',      '+91 98765 43210'],
    ['Password *',         'password', 'password', 'Min 6 characters'],
    ['Confirm Password *', 'confirm',  'password', 'Re-enter password'],
  ];

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', animation: 'fadeUp 0.4s ease' }}>
      <div style={{ background: '#fff', borderRadius: 24, padding: '44px 40px', width: '100%', maxWidth: 460, border: '1px solid #e8e8e4', boxShadow: '0 8px 40px rgba(0,0,0,0.08)' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 42, marginBottom: 10 }}>🌿</div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 700 }}>Create Account</h2>
          <p style={{ color: '#888', marginTop: 6, fontSize: 14 }}>Join FreshMart for fresh groceries daily</p>
        </div>

        {fields.map(([label, field, type, ph]) => (
          <div key={field} style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 5 }}>{label}</label>
            <input type={type} value={form[field]} placeholder={ph}
              onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
              onKeyDown={(e) => e.key === 'Enter' && handleRegister()}
              style={{ width: '100%', padding: '11px 14px', border: '1.5px solid #ddd', borderRadius: 10, fontSize: 14, outline: 'none' }}
              onFocus={(e) => (e.target.style.borderColor = '#2d6a4f')}
              onBlur={(e)  => (e.target.style.borderColor = '#ddd')}
            />
          </div>
        ))}

        <button onClick={handleRegister} disabled={loading}
          style={{ width: '100%', background: loading ? '#ccc' : '#2d6a4f', color: 'white', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', padding: '13px', borderRadius: 12, fontSize: 15, fontWeight: 600, marginTop: 10 }}>
          {loading ? 'Creating Account…' : 'Create Account →'}
        </button>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: '#888' }}>
          Already have an account?{' '}
          <button onClick={() => navigate('login')} style={{ color: '#2d6a4f', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>Sign in</button>
        </p>
      </div>
    </div>
  );
}
