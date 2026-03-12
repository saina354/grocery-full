import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import Orders from './Orders';

export default function Profile({ navigate }) {
  const { user, updateProfile, changePassword, logout } = useAuth();
  const toast = useToast();
  const [tab,     setTab]     = useState('profile');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name:    user?.name    || '',
    phone:   user?.phone   || '',
    street:  user?.address?.street  || '',
    city:    user?.address?.city    || '',
    state:   user?.address?.state   || '',
    pincode: user?.address?.pincode || '',
  });
  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' });

  if (!user) { navigate('login'); return null; }

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateProfile({
        name:  form.name,
        phone: form.phone,
        address: { street: form.street, city: form.city, state: form.state, pincode: form.pincode },
      });
      toast('Profile updated! ✅');
    } catch (err) {
      toast(err.response?.data?.message || 'Update failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async () => {
    if (pwForm.newPw !== pwForm.confirm) { toast('Passwords do not match', 'error'); return; }
    if (pwForm.newPw.length < 6) { toast('Password must be 6+ characters', 'error'); return; }
    setLoading(true);
    try {
      await changePassword(pwForm.current, pwForm.newPw);
      toast('Password changed! 🔐');
      setPwForm({ current: '', newPw: '', confirm: '' });
    } catch (err) {
      toast(err.response?.data?.message || 'Change failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const F = ({ label, field, formKey = 'main', type = 'text', placeholder = '' }) => {
    const val    = formKey === 'main' ? form[field]   : pwForm[field];
    const setter = formKey === 'main' ? setForm : setPwForm;
    return (
      <div style={{ marginBottom: 16 }}>
        <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 }}>{label}</label>
        <input type={type} value={val} placeholder={placeholder}
          onChange={(e) => setter((f) => ({ ...f, [field]: e.target.value }))}
          style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #ddd', borderRadius: 10, fontSize: 14, outline: 'none' }}
          onFocus={(e) => (e.target.style.borderColor = '#2d6a4f')}
          onBlur={(e)  => (e.target.style.borderColor = '#ddd')}
        />
      </div>
    );
  };

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '32px 20px', animation: 'fadeUp 0.4s ease' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32 }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg,#2d6a4f,#40916c)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, color: 'white', fontWeight: 700 }}>
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 700 }}>{user.name}</h1>
          <p style={{ color: '#888', marginTop: 2 }}>{user.email}</p>
          {user.role === 'admin' && <span style={{ background: '#fef3c7', color: '#92400e', fontSize: 11, fontWeight: 700, padding: '2px 10px', borderRadius: 20, marginTop: 4, display: 'inline-block' }}>Admin</span>}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, borderBottom: '1.5px solid #eee', marginBottom: 28 }}>
        {[['profile','👤 Profile'],['address','📍 Address'],['password','🔐 Password'],['orders','📦 Orders']].map(([t, label]) => (
          <button key={t} onClick={() => setTab(t)} style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: '10px 20px',
            fontSize: 14, fontWeight: 600, color: tab === t ? '#2d6a4f' : '#888',
            borderBottom: tab === t ? '2.5px solid #2d6a4f' : '2.5px solid transparent',
            marginBottom: -2, transition: 'color 0.2s',
          }}>{label}</button>
        ))}
      </div>

      {/* Profile tab */}
      {tab === 'profile' && (
        <div style={{ background: '#fff', borderRadius: 16, padding: 28, border: '1px solid #e8e8e4' }}>
          <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Personal Information</h3>
          <F label="Full Name"     field="name"  placeholder="John Doe" />
          <F label="Phone Number"  field="phone" type="tel" placeholder="+91 98765 43210" />
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 }}>Email (cannot change)</label>
            <input value={user.email} disabled style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #eee', borderRadius: 10, fontSize: 14, background: '#f7f7f5', color: '#888' }} />
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button onClick={handleSave} disabled={loading} style={{ background: loading ? '#ccc' : '#2d6a4f', color: 'white', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', padding: '11px 28px', borderRadius: 10, fontSize: 14, fontWeight: 600 }}>
              {loading ? 'Saving…' : 'Save Changes'}
            </button>
            <button onClick={() => { logout(); navigate('home'); toast('Logged out', 'info'); }} style={{ background: 'none', border: '1.5px solid #ef4444', cursor: 'pointer', padding: '11px 28px', borderRadius: 10, fontSize: 14, color: '#ef4444', fontWeight: 500 }}>
              Logout
            </button>
          </div>
        </div>
      )}

      {/* Address tab */}
      {tab === 'address' && (
        <div style={{ background: '#fff', borderRadius: 16, padding: 28, border: '1px solid #e8e8e4' }}>
          <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Saved Address</h3>
          <F label="Street Address" field="street"  placeholder="123, MG Road" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <F label="City"    field="city"    placeholder="Mumbai" />
            <F label="State"   field="state"   placeholder="Maharashtra" />
          </div>
          <F label="Pincode" field="pincode" placeholder="400001" />
          <button onClick={handleSave} disabled={loading} style={{ background: loading ? '#ccc' : '#2d6a4f', color: 'white', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', padding: '11px 28px', borderRadius: 10, fontSize: 14, fontWeight: 600, marginTop: 4 }}>
            {loading ? 'Saving…' : 'Save Address'}
          </button>
        </div>
      )}

      {/* Password tab */}
      {tab === 'password' && (
        <div style={{ background: '#fff', borderRadius: 16, padding: 28, border: '1px solid #e8e8e4' }}>
          <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Change Password</h3>
          <F label="Current Password" field="current" formKey="pw" type="password" placeholder="••••••••" />
          <F label="New Password"     field="newPw"   formKey="pw" type="password" placeholder="Min 6 characters" />
          <F label="Confirm Password" field="confirm" formKey="pw" type="password" placeholder="Re-enter new password" />
          <button onClick={handlePasswordChange} disabled={loading} style={{ background: loading ? '#ccc' : '#2d6a4f', color: 'white', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', padding: '11px 28px', borderRadius: 10, fontSize: 14, fontWeight: 600 }}>
            {loading ? 'Changing…' : 'Change Password'}
          </button>
        </div>
      )}

      {/* Orders tab */}
      {tab === 'orders' && <Orders navigate={navigate} />}
    </div>
  );
}
