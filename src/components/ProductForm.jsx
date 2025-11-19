import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductForm.css';

const ProductForm = ({ product, onSubmit, mode = 'add' }) => {
  const navigate = useNavigate();
  
  const initialFormData = product ? {
    ten: product.ten,
    danhMuc: product.danhMuc,
    gia: product.gia,
    soLuong: product.soLuong,
    moTa: product.moTa
  } : {
    ten: '',
    danhMuc: '',
    gia: '',
    soLuong: '',
    moTa: ''
  };

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});

  const categories = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

  const validate = () => {
    const newErrors = {};

    if (!formData.ten.trim()) {
      newErrors.ten = 'Tên sản phẩm là bắt buộc';
    } else if (formData.ten.trim().length < 3) {
      newErrors.ten = 'Tên sản phẩm phải có ít nhất 3 ký tự';
    }

    if (!formData.danhMuc) {
      newErrors.danhMuc = 'Vui lòng chọn danh mục';
    }

    if (!formData.gia) {
      newErrors.gia = 'Giá là bắt buộc';
    } else if (isNaN(formData.gia) || parseFloat(formData.gia) <= 0) {
      newErrors.gia = 'Giá phải là số dương';
    }

    if (!formData.soLuong) {
      newErrors.soLuong = 'Số lượng là bắt buộc';
    } else if (isNaN(formData.soLuong) || parseInt(formData.soLuong) <= 0 || !Number.isInteger(parseFloat(formData.soLuong))) {
      newErrors.soLuong = 'Số lượng phải là số nguyên dương';
    }

    if (!formData.moTa.trim()) {
      newErrors.moTa = 'Mô tả là bắt buộc';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const productData = {
      ...formData,
      gia: parseFloat(formData.gia),
      soLuong: parseInt(formData.soLuong)
    };

    if (product) {
      productData.id = product.id;
    }

    onSubmit(productData);
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2 className="form-title">
        {mode === 'add' ? 'Thêm sản phẩm mới' : 'Chỉnh sửa sản phẩm'}
      </h2>

      <div className="form-group">
        <label htmlFor="ten" className="form-label">
          Tên sản phẩm <span className="required">*</span>
        </label>
        <input
          type="text"
          id="ten"
          name="ten"
          value={formData.ten}
          onChange={handleChange}
          className={`form-input ${errors.ten ? 'error' : ''}`}
          placeholder="Nhập tên sản phẩm"
        />
        {errors.ten && <span className="error-message">{errors.ten}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="danhMuc" className="form-label">
          Danh mục <span className="required">*</span>
        </label>
        <select
          id="danhMuc"
          name="danhMuc"
          value={formData.danhMuc}
          onChange={handleChange}
          className={`form-input ${errors.danhMuc ? 'error' : ''}`}
        >
          <option value="">Chọn danh mục</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        {errors.danhMuc && <span className="error-message">{errors.danhMuc}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="gia" className="form-label">
            Giá <span className="required">*</span>
          </label>
          <input
            type="number"
            id="gia"
            name="gia"
            value={formData.gia}
            onChange={handleChange}
            className={`form-input ${errors.gia ? 'error' : ''}`}
            placeholder="Nhập giá"
            min="0"
            step="1000"
          />
          {errors.gia && <span className="error-message">{errors.gia}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="soLuong" className="form-label">
            Số lượng <span className="required">*</span>
          </label>
          <input
            type="number"
            id="soLuong"
            name="soLuong"
            value={formData.soLuong}
            onChange={handleChange}
            className={`form-input ${errors.soLuong ? 'error' : ''}`}
            placeholder="Nhập số lượng"
            min="0"
            step="1"
          />
          {errors.soLuong && <span className="error-message">{errors.soLuong}</span>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="moTa" className="form-label">
          Mô tả <span className="required">*</span>
        </label>
        <textarea
          id="moTa"
          name="moTa"
          value={formData.moTa}
          onChange={handleChange}
          className={`form-input form-textarea ${errors.moTa ? 'error' : ''}`}
          placeholder="Nhập mô tả sản phẩm"
          rows="4"
        />
        {errors.moTa && <span className="error-message">{errors.moTa}</span>}
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-cancel" onClick={handleCancel}>
          Hủy
        </button>
        <button type="submit" className="btn btn-submit">
          {mode === 'add' ? 'Thêm sản phẩm' : 'Cập nhật'}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
