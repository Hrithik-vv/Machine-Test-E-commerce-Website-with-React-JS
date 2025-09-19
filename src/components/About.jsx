import React from 'react'

export default function About() {
  return (
    <div style={{
      width: '100%',
      minHeight: '80vh',
      padding: '60px 24px',
      backgroundColor: '#f5f5f5',
      color: '#1f2937',
      fontFamily: "'Inter', sans-serif",
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      gap: 24
    }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#2563eb' }}>
        About Ecom-Store
      </h1>
      <p style={{ fontSize: '1.25rem', maxWidth: 800, lineHeight: 1.8 }}>
        Ecom-Store is a modern React e-commerce template designed to provide a seamless and visually appealing shopping experience.
      </p>
      <div style={{ fontSize: '1.125rem', maxWidth: 700, lineHeight: 1.8 }}>
        <ul style={{ listStyleType: 'disc', paddingLeft: 20, textAlign: 'left' }}>
          <li>Dynamic product listing with real data from <code style={{ background: '#e5e7eb', padding: '2px 4px', borderRadius: 4 }}>https://dummyjson.com/products</code></li>
          <li>Detailed product pages with high-quality images and descriptions</li>
          <li>Instant search functionality to filter products quickly</li>
          <li>Shopping cart with add, remove, and quantity adjustments</li>
        </ul>
      </div>
      <p style={{ fontSize: '1.125rem', maxWidth: 800, marginTop: 20 }}>
        Built with React, React Router, and a clean, modern UI to ensure your shopping experience is smooth and enjoyable.
      </p>
    </div>
  )
}
