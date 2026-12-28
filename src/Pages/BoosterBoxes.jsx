import React from 'react';
import Card from '../Components/card';
import ProductPage from '../Components/productpage';

function BoosterBoxes() {
  return (
    <ProductPage
      type="booster"
      CardComponent={Card}
      emptyMessage="Booster boxes are arriving soon. Please check back later!"
      showCondition={false}
    />
  );
}

export default BoosterBoxes;
