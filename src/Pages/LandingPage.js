import React from 'react';
import ImageCarousel from '../components/ImageCarousel';
import ProductSuggestion from '../components/ProductSuggestion';

const LandingPage = () => {
  return (
    <div className="p-6">
      <ImageCarousel />
      <ProductSuggestion/>
    </div>
  );
};

export default LandingPage;
