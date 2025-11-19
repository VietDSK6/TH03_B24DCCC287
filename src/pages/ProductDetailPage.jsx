import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProductById, deleteProduct } = useProducts();
  
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="detail-page">
        <div className="not-found">
          <h2>Sản phẩm không tồn tại</h2>
          <button className="btn btn-back" onClick={() => navigate('/')}>
            Quay lại trang chủ
          </button>
        </div>
      </div>
    );
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleEdit = () => {
    navigate(`/edit/${product.id}`);
  };

  const handleDelete = () => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa sản phẩm "${product.ten}"?`)) {
      deleteProduct(product.id);
      navigate('/');
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="detail-page">
      <div className="detail-container">
        <div className="detail-header">
          <button className="btn btn-back" onClick={handleBack}>
            ← Quay lại
          </button>
          <div className="detail-actions">
            <button className="btn btn-edit" onClick={handleEdit}>
              Chỉnh sửa
            </button>
            <button className="btn btn-delete" onClick={handleDelete}>
              Xóa
            </button>
          </div>
        </div>

        <div className="detail-content">
          <div className="detail-main">
            <span className="detail-category">{product.danhMuc}</span>
            <h1 className="detail-title">{product.ten}</h1>
            <p className="detail-price">{formatPrice(product.gia)}</p>
            
            <div className="detail-info">
              <div className="info-item">
                <span className="info-label">Số lượng:</span>
                <span className="info-value">{product.soLuong}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Mã sản phẩm:</span>
                <span className="info-value">#{product.id}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Danh mục:</span>
                <span className="info-value">{product.danhMuc}</span>
              </div>
            </div>
          </div>

          <div className="detail-description">
            <h2 className="description-title">Mô tả sản phẩm</h2>
            <p className="description-text">{product.moTa}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
