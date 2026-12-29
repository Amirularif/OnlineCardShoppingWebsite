import React from 'react';
import ProductPage from '../Components/productpage';

function BoosterBoxes() {
  return (
    <ProductPage
      type="booster"
      emptyMessage="Booster boxes are arriving soon. Please check back later!"
      showCondition={false}
    />
  );
}

export default BoosterBoxes;
