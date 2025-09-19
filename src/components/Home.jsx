import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import Loading from './Loading'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetch('https://dummyjson.com/products?limit=100')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok')
        return res.json()
      })
      .then(data => {
        if (!mounted) return
        setProducts(data.products || [])
        setError(null)
      })
      .catch(err => {
        if (!mounted) return
        setError('Failed to load products')
        console.error(err)
      })
      .finally(() => mounted && setLoading(false))

    return () => { mounted = false }
  }, [])

  const filtered = products.filter(p => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return p.title.toLowerCase().includes(q) ||
           (p.description || '').toLowerCase().includes(q) ||
           (p.brand || '').toLowerCase().includes(q)
  })

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    autoplay: true,
    autoplaySpeed: 4000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false
  }

  const banners = [
    { id: 1, image: '/banner1.jpg', alt: 'Mega Sale' },
    { id: 2, image: '/banner2.jpg', alt: 'New Arrivals' },
    { id: 3, image: '/banner3.jpg', alt: 'Exclusive Brands' },
  ]

  return (
    <div style={{ width: '100%', margin: 0, padding: 0, fontFamily: "'Inter', sans-serif", backgroundColor: '#f5f5f5' }}>


      <div style={{ marginBottom: 48 }}>
        <Slider {...sliderSettings}>
          {banners.map(b => (
            <div key={b.id}>
              <img
                src={b.image}
                alt={b.alt}
                style={{
                  width: '100%',
                  maxHeight: '500px',
                  objectFit: 'cover',
                  borderRadius: '0',
                  filter: 'brightness(0.9)'
                }}
              />
            </div>
          ))}
        </Slider>
      </div>

      {/* Heading + Search */}
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 700, color: '#111827', marginBottom: 16 }}>
          Explore Our Products
        </h1>
        <p style={{ color: '#6b7280', fontSize: '1.125rem', marginBottom: 24 }}>
          Find the perfect product for you
        </p>
        <div style={{ maxWidth: 500, margin: '0 auto' }}>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search products..."
            style={{
              width: '100%',
              padding: '14px 20px',
              borderRadius: 9999,
              border: '1px solid #d1d5db',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              fontSize: '1rem',
              outline: 'none',
              transition: 'all 0.3s',
            }}
          />
        </div>
      </div>

  
      {loading && <Loading />}
      {error && <div style={{ color: 'red', textAlign: 'center', marginBottom: 32 }}>{error}</div>}

     
      {!loading && !error && (
        filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 36, color: '#9ca3af' }}>
            No products found for "{query}"
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
            maxWidth: 1400,
            margin: '0 auto 64px auto',
            padding: '0 24px'
          }}>
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )
      )}
    </div>
  )
}
