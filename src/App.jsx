// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./components/Home.jsx";               // <- changed to Home.jsx
import ProductDetails from "./components/ProductDetails.jsx";
import Cart from "./components/Cart.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import About from './components/About.jsx'


export default function App(){
  return (
    <CartProvider>
      <div style={{display:'flex', flexDirection:'column', minHeight:'100vh'}}>
        <Header />
        <main style={{flex:1, background:'#f7fafc', paddingTop:24, paddingBottom:24}}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </CartProvider>
  )
}
