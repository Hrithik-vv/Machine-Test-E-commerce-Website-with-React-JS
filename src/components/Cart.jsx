import React from 'react'
import { useCart, useCartDispatch, calcTotals } from '../context/CartContext'

export default function Cart(){
  const items = useCart() || []
  const dispatch = useCartDispatch()
  const { totalQuantity, totalPrice } = calcTotals(items)

  function inc(item){
    dispatch({ type: 'setQuantity', payload: { id: item.id, quantity: item.quantity + 1 }})
  }
  function dec(item){
    dispatch({ type: 'setQuantity', payload: { id: item.id, quantity: item.quantity - 1 }})
  }
  function remove(item){
    dispatch({ type: 'remove', payload: item.id })
  }
  function clear(){
    dispatch({ type: 'clear' })
  }

  return (
    <div className="container">
      <h1 style={{fontSize:22, fontWeight:700, marginBottom:12}}>Shopping Cart</h1>

      <div style={{display:'grid', gridTemplateColumns:'2fr 320px', gap:20}}>
        <div>
          <div className="cart-list">
            {items.length === 0 ? (
              <div style={{padding:24, textAlign:'center', color:'#6b7280'}}>Your cart is empty.</div>
            ) : (
              items.map(it => (
                <div key={it.id} className="cart-item">
                  <div style={{width:72, height:72, background:'#fff', borderRadius:6, overflow:'hidden', display:'flex', alignItems:'center', justifyContent:'center'}}>
                    <img src={it.thumbnail} alt={it.title} style={{maxWidth:'100%', maxHeight:'100%'}} />
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700}}>{it.title}</div>
                    <div style={{color:'var(--muted)'}}>₹{it.price} × {it.quantity} = ₹{it.price * it.quantity}</div>
                  </div>
                  <div style={{display:'flex', flexDirection:'column', alignItems:'flex-end', gap:8}}>
                    <div className="qty-controls">
                      <button onClick={() => dec(it)}>-</button>
                      <div style={{padding:'6px 10px', border:'1px solid #eee', borderRadius:6}}>{it.quantity}</div>
                      <button onClick={() => inc(it)}>+</button>
                    </div>
                    <button onClick={() => remove(it)} style={{background:'transparent', border:'none', color:'#ef4444', cursor:'pointer'}}>Remove</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <aside>
          <div style={{background:'#fff', padding:16, borderRadius:8, boxShadow:'0 6px 18px rgba(2,6,23,0.06)'}}>
            <div style={{marginBottom:8}}>Items: <strong>{totalQuantity}</strong></div>
            <div style={{marginBottom:12}}>Total: <strong>₹{totalPrice}</strong></div>
            <div style={{display:'flex', gap:8}}>
              <button className="btn" onClick={() => alert('Checkout simulated')}>Checkout</button>
              <button className="btn secondary" onClick={clear}>Clear</button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
