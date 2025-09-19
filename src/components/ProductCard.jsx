import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useCartDispatch } from '../context/CartContext'

export default function ProductCard({ product }){
  const navigate = useNavigate()
  const dispatch = useCartDispatch()

  function handleAdd(e){
    e.stopPropagation()
    dispatch({ type: 'add', payload: {
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail || (product.images && product.images[0]) || '',
      quantity: 1
    }})
  }

  return (
    <div onClick={() => navigate(`/product/${product.id}`)} className="card">
      <div className="thumb">
        <img src={product.thumbnail || (product.images && product.images[0])} alt={product.title} />
      </div>
      <div className="meta">
        <h4>{product.title}</h4>
        <p>₹{product.price}</p>
      </div>
      <div className="actions">
        <button onClick={handleAdd} className="btn">Add to cart</button>
        <button onClick={(e)=>{ e.stopPropagation(); navigate(`/product/${product.id}`) }} className="btn secondary">View</button>
      </div>
    </div>
  )
}
