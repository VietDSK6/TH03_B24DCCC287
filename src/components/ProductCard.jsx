import { useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { deleteProduct } = useProducts();

  const handleDelete = () => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa sản phẩm "${product.ten}"?`)) {
      deleteProduct(product.id);
    }
  };

  const handleEdit = () => {
    navigate(`/edit/${product.id}`);
  };

  const handleViewDetail = () => {
    navigate(`/products/${product.id}`);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  return (
    <div className="product-card">
      <div className="product-card-header">
        <span className="product-category">{product.danhMuc}</span>
      </div>
      <div className="product-card-body">
        <h3 className="product-title">{product.ten}</h3>
        <p className="product-price">{formatPrice(product.gia)}</p>
        <p className="product-quantity">Số lượng: {product.soLuong}</p>
        <p className="product-description">{product.moTa.substring(0, 80)}...</p>
      </div>
      <div className="product-card-footer">
        <button className="btn btn-view" onClick={handleViewDetail}>
          Chi tiết
        </button>
        <button className="btn btn-edit" onClick={handleEdit}>
          Sửa
        </button>
        <button className="btn btn-delete" onClick={handleDelete}>
          Xóa
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
