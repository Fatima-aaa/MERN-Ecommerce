// src/Components/Allproduct.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Contentproduct from './allproductfiles/Contentproduct';
import Relatedproducts from './allproductfiles/Relatedproducts';

function Allproduct() {
  const navigate = useNavigate();

  const handleBuyClick = () => {
    navigate('/detailproduct'); // Navigate to the ProductDetail page
  };

  return (
    <div>
      <Contentproduct onBuyClick={handleBuyClick} />
      <Relatedproducts />
    </div>
  );
}

export default Allproduct;
