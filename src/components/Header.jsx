import React from 'react'
import { NavLink } from 'react-router-dom'
import { useCart, calcTotals } from '../context/CartContext'

export default function Header() {
  const cart = useCart() || []
  const { totalQuantity } = calcTotals(cart)

  const baseLinkStyle = {
    fontSize: '1rem',
    textDecoration: 'none',
    padding: '8px 16px',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(4px)'
  }

  const activeLinkStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    color: '#fff',
    fontWeight: '600',
    boxShadow: '0 0 6px rgba(255,255,255,0.3)'
  }

  return (
    <header style={{
      background: 'linear-gradient(135deg, #2c3e50, #4ca1af)',
      padding: '20px 0',
      boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
      color: '#fff',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 32px'
      }}>
        {/* Brand & Navigation */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          <NavLink to="/" style={{
            fontSize: '1.8rem',
            fontWeight: '700',
            color: '#fff',
            textDecoration: 'none',
            letterSpacing: '1px'
          }}>
            🛒 Ecom-Store
          </NavLink>

          <nav style={{ display: 'flex', gap: 12 }}>
            <NavLink
              to="/"
              end
              style={({ isActive }) =>
                isActive
                  ? { ...baseLinkStyle, ...activeLinkStyle }
                  : { ...baseLinkStyle, color: '#e0e0e0' }
              }
            >
              Products
            </NavLink>

            <NavLink
              to="/about"
              style={({ isActive }) =>
                isActive
                  ? { ...baseLinkStyle, ...activeLinkStyle }
                  : { ...baseLinkStyle, color: '#e0e0e0' }
              }
            >
              About
            </NavLink>
          </nav>
        </div>

        {/* Cart */}
        <div>
          <NavLink to="/cart" style={{
            position: 'relative',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '10px 16px',
            borderRadius: '10px',
            backgroundColor: 'rgba(255,255,255,0.1)',
            color: '#fff',
            textDecoration: 'none',
            transition: 'background 0.3s ease',
            boxShadow: '0 0 8px rgba(255,255,255,0.2)'
          }}>
            <svg xmlns="http://www.w3.org/2000/svg" style={{ height: 22, width: 22 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 7M7 13l-2 5m5-5v5m4-5v5m1 0h-6" />
            </svg>
            <span style={{ fontSize: 15 }}>Cart</span>
            {totalQuantity > 0 && (
              <span style={{
                position: 'absolute',
                top: -6,
                right: -6,
                backgroundColor: '#ff4d4f',
                color: '#fff',
                borderRadius: '50%',
                padding: '3px 7px',
                fontSize: '12px',
                fontWeight: 'bold',
                boxShadow: '0 0 6px rgba(0,0,0,0.3)'
              }}>
                {totalQuantity}
              </span>
            )}
          </NavLink>
        </div>
      </div>
    </header>
  )
}