import React from 'react';
import GradedCard from '../Components/gradedcard';
import ProductPage from '../Components/productpage';

function GradedCards() {
  return <ProductPage type="graded" CardComponent={GradedCard} emptyMessage="No graded cards yet" />;
}

export default GradedCards;
