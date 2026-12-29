import React, { useState } from 'react';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';
import '../styles.css';

const GENERATIONS = {
  title: 'Generation',
  key: 'generations',
  options: [
    { value: 'Sword and Shield', label: 'Sword & Shield' },
    { value: 'Sun and Moon', label: 'Sun & Moon' },
    { value: 'Black and White', label: 'Black & White' },
    { value: 'Scarlet and Violet', label: 'Scarlet & Violet' },
    { value: 'Mega Evolution', label: 'Mega Evolution' },
  ],
};
const STOCK = {
  title: 'Stock Status',
  key: 'stock',
  options: [
    { value: 'in', label: 'In Stock' },
    { value: 'out', label: 'Out of Stock' },
  ],
};
const CONDITIONS = {
  title: 'Condition',
  key: 'conditions',
  options: [
    { value: '10', label: 'Mint 10' },
    { value: '9', label: 'Mint 9' },
    { value: '8', label: 'Mint 8' },
  ],
};

function Filter({ filters, onChange, onClear, priceRange, showCondition = true }) {
  const [open, setOpen] = useState(false); // only used on phones
  const groups = showCondition ? [GENERATIONS, STOCK, CONDITIONS] : [GENERATIONS, STOCK];
  const price = filters.price || priceRange;

  // Add the option if it was off, remove it if it was on
  const toggle = (key, value) => {
    const chosen = filters[key];
    onChange({
      ...filters,
      [key]: chosen.includes(value) ? chosen.filter((other) => other !== value) : [...chosen, value],
    });
  };

  return (
    <>
    <button type="button" className="filter-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
      {open ? 'Hide filters' : 'Show filters'}
    </button>
    <div className={open ? 'filter-search-container open' : 'filter-search-container'}>
      <div className="filter-header">FILTER</div>
      {groups.map((group) => (
        <div className="filter-group" key={group.key}>
          <div className="filter-title">{group.title}</div>
          {group.options.map((option) => (
            <label className="filter-item" key={option.value}>
              <span>{option.label}</span>
              <span className="toggle-switch">
                <input
                  type="checkbox"
                  checked={filters[group.key].includes(option.value)}
                  onChange={() => toggle(group.key, option.value)}
                />
                <span className="slider"></span>
              </span>
            </label>
          ))}
        </div>
      ))}
      <div className="filter-group">
        <div className="filter-title">Price</div>
        <div className="filter-price">
          <Slider
            range
            min={priceRange[0]}
            max={priceRange[1]}
            value={price}
            onChange={(value) => onChange({ ...filters, price: value })}
            allowCross={false}
            disabled={priceRange[0] === priceRange[1]}
            ariaLabelForHandle={['Lowest price', 'Highest price']}
          />
          <div className="filter-price-values">
            <span>${price[0]}</span>
            <span>${price[1]}</span>
          </div>
        </div>
      </div>
      <button type="button" className="filter-clear" onClick={onClear}>Clear filters</button>
    </div>
    </>
  );
}

export default Filter;
