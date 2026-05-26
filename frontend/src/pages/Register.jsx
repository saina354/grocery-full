import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import API from '../utils/api';

export default function Register({ navigate }) {
  const { loginWithData } = useAuth(); // ✅ login → loginWithData
  const toast = useToast();

  const [step, setStep]     = useState('register');
  const [form, setForm]     = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [otp, setOtp]       = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    const { name, email, password, confirm } = form;
    if (!name || !email || !password) { toast('Please fill required fields', 'error'); return; }
    if (password !== confirm)          { toast('Passwords do not match', 'error'); return; }
    if (password.length < 6)           { toast('Password must be 6+ characters', 'error'); return; }

    setLoading(true);
    try {
      await API.post('/auth/register', { name, email, password, phone: form.phone });
      toast('OTP sent to your email! 📧');
      setStep('otp');
    } catch (err) {
      toast(err.response?.data?.message || 'Registration failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp || otp.length !== 6) { toast('Please enter valid 6-digit OTP', 'error'); return; }

    setLoading(true);
    try {
      const res = await API.post('/auth/verify-otp', { email: form.email, otp });
      loginWithData(res.data.user, res.data.token); // ✅ loginWithData use kar rahe hain
      toast(`Welcome to FreshMart, ${res.data.user.name}! 🎉`);
      navigate('home');
    } catch (err) {
      toast(err.response?.data?.message || 'Wrong OTP', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      await API.post('/auth/resend-otp', { email: form.email });
      toast('New OTP sent! 📧');
    } catch (err) {
      toast(err.response?.data?.message || 'Failed to resend', 'error');
    }
  };

  const fields = [
    ['Full Name *',        'name',     'text',     'John Doe'],
    ['Email Address *',    'email',    'email',    'you@example.com'],
    ['Phone Number',       'phone',    'tel',      '+91 98765 43210'],
    ['Password *',         'password', 'password', 'Min 6 characters'],
    ['Confirm Password *', 'confirm',  'password', 'Re-enter password'],
  ];

  if (step === 'otp') {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
        <div style={{ background: '#fff', borderRadius: 24, padding: '44px 40px', width: '100%', maxWidth: 460, border: '1px solid #e8e8e4', boxShadow: '0 8px 40px rgba(0,0,0,0.08)', textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📧</div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 26, fontWeight: 700, marginBottom: 8 }}>Verify Your Email</h2>
          <p style={{ color: '#888', fontSize: 14, marginBottom: 6 }}>OTP bheja gaya hai:</p>
          <p style={{ color: '#2d6a4f', fontWeight: 700, fontSize: 15, marginBottom: 28 }}>{form.email}</p>

          <input
            type="text"
            maxLength={6}
            value={otp}
            placeholder="Enter 6-digit OTP"
            onChange={(e) => setOtp(e.target.value.replace(/\D/, ''))}
            onKeyDown={(e) => e.key === 'Enter' && handleVerifyOtp()}
            style={{
              width: '100%', padding: '14px', border: '2px solid #ddd', borderRadius: 12,
              fontSize: 22, textAlign: 'center', letterSpacing: 10, fontWeight: 700,
              outline: 'none', marginBottom: 16, boxSizing: 'border-box'
            }}
            onFocus={(e) => (e.target.style.borderColor = '#2d6a4f')}
            onBlur={(e)  => (e.target.style.borderColor = '#ddd')}
          />

          <button onClick={handleVerifyOtp} disabled={loading}
            style={{ width: '100%', background: loading ? '#ccc' : '#2d6a4f', color: 'white', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', padding: '13px', borderRadius: 12, fontSize: 15, fontWeight: 600, marginBottom: 14 }}>
            {loading ? 'Verifying…' : 'Verify OTP ✓'}
          </button>

          <p style={{ fontSize: 13, color: '#888' }}>
            OTP nahi mila?{' '}
            <button onClick={handleResend} style={{ color: '#2d6a4f', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>
              Resend OTP
            </button>
          </p>

          <p style={{ fontSize: 13, color: '#888', marginTop: 10 }}>
            <button onClick={() => setStep('register')} style={{ color: '#999', background: 'none', border: 'none', cursor: 'pointer', fontSize: 13 }}>
              ← Back to Register
            </button>
          </p>
        </div>
      </div>
    );
  }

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
          {loading ? 'Sending OTP…' : 'Create Account →'}
        </button>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: '#888' }}>
          Already have an account?{' '}
          <button onClick={() => navigate('login')} style={{ color: '#2d6a4f', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>Sign in</button>
        </p>
      </div>
    </div>
  );
}