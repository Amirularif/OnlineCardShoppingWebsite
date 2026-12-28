import React from 'react';
import Card from '../Components/card';
import ProductPage from '../Components/productpage';

function Home() {
  return <ProductPage type="single" CardComponent={Card} emptyMessage="No cards yet" />;
}

export default Home;
