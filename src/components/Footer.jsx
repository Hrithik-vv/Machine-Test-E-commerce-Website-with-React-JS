import React from 'react'

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: '#1f2937',
      color: '#f9fafb',
      padding: '40px 24px',
      fontFamily: "'Inter', sans-serif",
      marginTop: '40px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: '24px'
      }}>
        {/* About / Brand */}
        <div style={{ flex: '1 1 250px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: 12, color: '#ff6b6b' }}>Ecom-Store</h2>
          <p style={{ lineHeight: 1.6, color: '#d1d5db' }}>
            Your go-to React e-commerce template for a smooth shopping experience. Products, cart, search, and more—all in one place.
          </p>
        </div>

        {/* Links */}
        <div style={{ flex: '1 1 150px' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: 12 }}>Quick Links</h3>
          <ul style={{ listStyle: 'none', padding: 0, lineHeight: 2 }}>
            <li><a href="/" style={{ color: '#9ca3af', textDecoration: 'none', transition: '0.2s', hover: { color: '#fff' } }}>Home</a></li>
            <li><a href="/about" style={{ color: '#9ca3af', textDecoration: 'none', transition: '0.2s' }}>About</a></li>
            <li><a href="/cart" style={{ color: '#9ca3af', textDecoration: 'none', transition: '0.2s' }}>Cart</a></li>
            <li><a href="/contact" style={{ color: '#9ca3af', textDecoration: 'none', transition: '0.2s' }}>Contact</a></li>
          </ul>
        </div>

        {/* Social */}
        <div style={{ flex: '1 1 150px' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: 12 }}>Follow Us</h3>
          <div style={{ display: 'flex', gap: 12 }}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: '#9ca3af' }}>
              <i className="fab fa-facebook-f"></i> Facebook
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: '#9ca3af' }}>
              <i className="fab fa-twitter"></i> Twitter
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: '#9ca3af' }}>
              <i className="fab fa-instagram"></i> Instagram
            </a>
          </div>
        </div>
      </div>

      <div style={{
        borderTop: '1px solid #374151',
        marginTop: 32,
        paddingTop: 16,
        textAlign: 'center',
        color: '#9ca3af',
        fontSize: '0.875rem'
      }}>
        © {new Date().getFullYear()} Ecom-Store — Built with React
      </div>
    </footer>
  )
}
