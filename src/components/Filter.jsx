import { useState } from 'react';
import './Filter.css';

const Filter = ({ selectedCategory, onCategoryChange, priceRange, onPriceRangeChange }) => {
  const [localPriceRange, setLocalPriceRange] = useState(priceRange);

  const categories = ['Tất cả', 'Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

  const handlePriceChange = (field, value) => {
    const newRange = { ...localPriceRange, [field]: value };
    setLocalPriceRange(newRange);
  };

  const applyPriceFilter = () => {
    onPriceRangeChange(localPriceRange);
  };

  const resetPriceFilter = () => {
    const resetRange = { min: '', max: '' };
    setLocalPriceRange(resetRange);
    onPriceRangeChange(resetRange);
  };

  return (
    <div className="filter-container">
      <div className="filter-section">
        <h3 className="filter-title">Danh mục</h3>
        <div className="category-buttons">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h3 className="filter-title">Khoảng giá</h3>
        <div className="price-inputs">
          <input
            type="number"
            placeholder="Giá tối thiểu"
            value={localPriceRange.min}
            onChange={(e) => handlePriceChange('min', e.target.value)}
            className="price-input"
          />
          <span className="price-separator">-</span>
          <input
            type="number"
            placeholder="Giá tối đa"
            value={localPriceRange.max}
            onChange={(e) => handlePriceChange('max', e.target.value)}
            className="price-input"
          />
        </div>
        <div className="price-actions">
          <button className="btn-apply" onClick={applyPriceFilter}>
            Áp dụng
          </button>
          <button className="btn-reset" onClick={resetPriceFilter}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default Filter;
