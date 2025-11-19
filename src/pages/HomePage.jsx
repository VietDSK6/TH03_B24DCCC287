import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import Filter from '../components/Filter';
import Pagination from '../components/Pagination';
import './HomePage.css';

const ITEMS_PER_PAGE = 6;

const HomePage = () => {
  const navigate = useNavigate();
  const { products } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.ten.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== 'Tất cả') {
      filtered = filtered.filter(product => product.danhMuc === selectedCategory);
    }

    if (priceRange.min !== '' || priceRange.max !== '') {
      filtered = filtered.filter(product => {
        const min = priceRange.min === '' ? 0 : parseFloat(priceRange.min);
        const max = priceRange.max === '' ? Infinity : parseFloat(priceRange.max);
        return product.gia >= min && product.gia <= max;
      });
    }

    return filtered;
  }, [products, searchTerm, selectedCategory, priceRange]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handlePriceRangeChange = (range) => {
    setPriceRange(range);
    setCurrentPage(1);
  };

  const handleAddProduct = () => {
    navigate('/add');
  };

  return (
    <div className="home-page">
      <header className="page-header">
        <h1 className="page-title">Quản lý sản phẩm</h1>
        <button className="btn-add-product" onClick={handleAddProduct}>
          + Thêm sản phẩm
        </button>
      </header>

      <div className="search-section">
        <SearchBar searchTerm={searchTerm} onSearchChange={handleSearchChange} />
      </div>

      <Filter
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        priceRange={priceRange}
        onPriceRangeChange={handlePriceRangeChange}
      />

      {currentProducts.length === 0 ? (
        <div className="no-products">
          <p>Không tìm thấy sản phẩm nào</p>
        </div>
      ) : (
        <>
          <div className="product-grid">
            {currentProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalProducts={filteredProducts.length}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
};

export default HomePage;
