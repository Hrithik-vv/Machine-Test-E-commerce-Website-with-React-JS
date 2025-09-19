import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loading from './Loading'
import { useCartDispatch } from '../context/CartContext'

export default function ProductDetails(){
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const dispatch = useCartDispatch()

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Network error')
        return res.json()
      })
      .then(data => {
        if (!mounted) return
        setProduct(data)
        setError(null)
      })
      .catch(err => {
        if (!mounted) return
        console.error(err)
        setError('Failed to load product')
      })
      .finally(() => mounted && setLoading(false))

    return () => { mounted = false }
  }, [id])

  function addToCart(){
    if(!product) return
    dispatch({ type: 'add', payload: {
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail || (product.images && product.images[0]) || '',
      quantity: 1
    }})
  }

  if (loading) return <div className="container"><Loading /></div>
  if (error) return <div className="container" style={{color:'red'}}>{error}</div>
  if (!product) return null

  return (
    <div className="container">
      <div className="product-grid">
        <div>
          <div style={{background:'#fff', padding:12, borderRadius:8, boxShadow:'0 6px 18px rgba(2,6,23,0.06)'}}>
            <div style={{height:360, display:'flex', alignItems:'center', justifyContent:'center'}}>
              <img src={product.thumbnail || (product.images && product.images[0])} alt={product.title} style={{maxWidth:'100%', maxHeight:'100%'}} />
            </div>
            {product.images?.length > 0 && (
              <div className="thumbs-row">
                {product.images.slice(0,4).map((s,idx) => (
                  <div className="thumb-small" key={idx}>
                    <img src={s} alt={idx} style={{maxWidth:'100%', maxHeight:'100%'}} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div>
          <h2 style={{marginTop:0}}>{product.title}</h2>
          <div style={{color:'var(--brand)', fontWeight:700}}>₹{product.price}</div>
          <p style={{color:'var(--muted)'}}>{product.description}</p>

          <div style={{marginTop:18}}>
            <div style={{marginBottom:10}}>Brand: <strong>{product.brand}</strong></div>
            <div>Category: <strong>{product.category}</strong></div>
            <div>Rating: <strong>{product.rating}</strong></div>
            <div>Stock: <strong>{product.stock}</strong></div>
          </div>

          <div style={{marginTop:18}}>
            <button className="btn" onClick={addToCart}>Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  )
}
