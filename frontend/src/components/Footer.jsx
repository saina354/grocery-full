export default function Footer({ navigate }) {
  const links = [
    ['Quick Links', [['Home','home'],['Shop','shop'],['Cart','cart'],['Orders','orders']]],
    ['Account',     [['Login','login'],['Register','register'],['Profile','profile'],['Track Order','orders']]],
    ['Support',     [['About Us',null],['Contact',null],['Privacy Policy',null],['Terms & Conditions',null]]],
  ];

  return (
    <footer style={{ background: '#1b4332', color: 'rgba(255,255,255,0.75)', padding: '56px 20px 24px', marginTop: 80 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 36, marginBottom: 48 }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <span style={{ fontSize: 24 }}>🛒</span>
              <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, color: 'white' }}>FreshMart</span>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.9, opacity: 0.65 }}>
              Fresh groceries from local farms to your doorstep. Quality, freshness and convenience guaranteed daily.
            </p>
            <div style={{ marginTop: 18, display: 'flex', gap: 10 }}>
              {['📧','📞','🌐'].map((icon, i) => (
                <span key={i} style={{ fontSize: 20, opacity: 0.6 }}>{icon}</span>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {links.map(([title, items]) => (
            <div key={title}>
              <h4 style={{ color: 'white', fontWeight: 700, marginBottom: 14, fontSize: 14, letterSpacing: 0.5, textTransform: 'uppercase' }}>
                {title}
              </h4>
              {items.map(([label, page]) => (
                <button
                  key={label}
                  onClick={() => page && navigate(page)}
                  style={{
                    display: 'block', background: 'none', border: 'none',
                    cursor: page ? 'pointer' : 'default',
                    color: 'rgba(255,255,255,0.6)', fontSize: 13,
                    marginBottom: 9, textAlign: 'left', padding: 0,
                    transition: 'color 0.2s',
                  }}
                  onMouseOver={(e) => e.target.style.color = 'white'}
                  onMouseOut={(e)  => e.target.style.color = 'rgba(255,255,255,0.6)'}
                >
                  {label}
                </button>
              ))}
            </div>
          ))}
        </div>

        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: 20,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 12,
        }}>
          <p style={{ fontSize: 12, opacity: 0.45 }}>© 2026 FreshMart. All rights reserved. Built with MERN Stack + MongoDB.</p>
          <p style={{ fontSize: 12, opacity: 0.45 }}>🚚 Free delivery on orders above ₹500 &nbsp;|&nbsp; 📞 +91 98765 43210</p>
        </div>
      </div>
    </footer>
  );
}
