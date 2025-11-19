import { useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import ProductForm from '../components/ProductForm';
import './AddProductPage.css';

const AddProductPage = () => {
  const navigate = useNavigate();
  const { addProduct } = useProducts();

  const handleSubmit = (productData) => {
    addProduct(productData);
    navigate('/');
  };

  return (
    <div className="add-product-page">
      <ProductForm onSubmit={handleSubmit} mode="add" />
    </div>
  );
};

export default AddProductPage;
