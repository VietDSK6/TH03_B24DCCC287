import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import ProductForm from '../components/ProductForm';
import './EditProductPage.css';

const EditProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProductById, updateProduct } = useProducts();
  
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="edit-product-page">
        <div className="not-found">
          <h2>Sản phẩm không tồn tại</h2>
          <button className="btn btn-back" onClick={() => navigate('/')}>
            Quay lại trang chủ
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = (productData) => {
    updateProduct(productData);
    navigate('/');
  };

  return (
    <div className="edit-product-page">
      <ProductForm product={product} onSubmit={handleSubmit} mode="edit" />
    </div>
  );
};

export default EditProductPage;
