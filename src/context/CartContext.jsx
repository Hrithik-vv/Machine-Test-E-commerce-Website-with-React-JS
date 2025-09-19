import React, { createContext, useContext, useEffect, useReducer } from 'react'

const CartStateContext = createContext()
const CartDispatchContext = createContext()
const STORAGE_KEY = 'ecom_cart_v1'

function cartReducer(state, action){
  switch(action.type){
    case 'hydrate':
      return action.payload || []
    case 'add': {
      const item = action.payload
      const exists = state.find(i => i.id === item.id)
      if (exists) {
        return state.map(i => i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i)
      }
      return [...state, item]
    }
    case 'remove':
      return state.filter(i => i.id !== action.payload)
    case 'setQuantity': {
      const { id, quantity } = action.payload
      if (quantity <= 0) return state.filter(i => i.id !== id)
      return state.map(i => i.id === id ? { ...i, quantity } : i)
    }
    case 'clear':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }){
  const [state, dispatch] = useReducer(cartReducer, [])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) dispatch({ type: 'hydrate', payload: JSON.parse(raw) })
    } catch (e) {
      console.error('Failed to hydrate cart', e)
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch (e) {
      console.error('Failed to persist cart', e)
    }
  }, [state])

  return (
    <CartDispatchContext.Provider value={dispatch}>
      <CartStateContext.Provider value={state}>
        {children}
      </CartStateContext.Provider>
    </CartDispatchContext.Provider>
  )
}

export function useCart(){
  return useContext(CartStateContext)
}

export function useCartDispatch(){
  return useContext(CartDispatchContext)
}

/* Helper: compute totals safely */
export function calcTotals(items){
  let totalQuantity = 0
  let totalPrice = 0
  for (const it of (items || [])){
    const q = Number(it.quantity) || 0
    const p = Number(it.price) || 0
    totalQuantity += q
    totalPrice += q * p
  }
  return { totalQuantity, totalPrice }
}
