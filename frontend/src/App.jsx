import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './Components/Header';
import Footer from './Components/Footer';
import Home from './Components/Home';
import About from './Components/About';
import Allproduct from './Components/Allproduct';
import Contact from './Components/Contact';
import Blog from "./Components/Blog";
import Signup from './Components/Signup';
import Signin from './Components/Signin'; 
import Detailproduct from './Components/Detailproduct';
import BlogDetail from './Components/Blogdetail';
import Cart from './Components/Cart';
import Checkout from './Components/Checkout'
import ProductSpecs from './Components/ProductSpecs';
import Productreview from './Components/Productreview';
import Confirmation from './Components/Confirmation'

function App() {

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/signin" element={<Signin />} /> 
        <Route path="/signup" element={<Signup />} /> 
        <Route path="/" element={<Home />} />
        <Route path="/detailproduct" element={<Detailproduct />} />
        <Route path="/blogdetail" element={<BlogDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/productspecs" element={<ProductSpecs />} />
        <Route path="/productreview" element={<Productreview />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/about" element={<About />} />
        <Route path="/allproduct" element={<Allproduct />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
