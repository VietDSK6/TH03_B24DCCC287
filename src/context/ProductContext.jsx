import { createContext, useContext, useReducer } from 'react';

const initialProducts = [
  {
    id: 1,
    ten: 'iPhone 15 Pro',
    danhMuc: 'Điện tử',
    gia: 25000000,
    soLuong: 10,
    moTa: 'Điện thoại thông minh cao cấp với chip A17 Pro, camera 48MP và màn hình Dynamic Island'
  },
  {
    id: 2,
    ten: 'Áo Thun Nam',
    danhMuc: 'Quần áo',
    gia: 150000,
    soLuong: 50,
    moTa: 'Áo thun nam cotton 100%, thoáng mát, nhiều màu sắc'
  },
  {
    id: 3,
    ten: 'Bánh mì sandwich',
    danhMuc: 'Đồ ăn',
    gia: 25000,
    soLuong: 100,
    moTa: 'Bánh mì sandwich thập cẩm, tươi ngon, giá cả phải chăng'
  },
  {
    id: 4,
    ten: 'Sách Lập trình React',
    danhMuc: 'Sách',
    gia: 250000,
    soLuong: 30,
    moTa: 'Sách học lập trình React từ cơ bản đến nâng cao'
  },
  {
    id: 5,
    ten: 'MacBook Pro M3',
    danhMuc: 'Điện tử',
    gia: 45000000,
    soLuong: 5,
    moTa: 'Laptop cao cấp với chip M3, 16GB RAM, 512GB SSD'
  },
  {
    id: 6,
    ten: 'Quần Jean Nam',
    danhMuc: 'Quần áo',
    gia: 350000,
    soLuong: 40,
    moTa: 'Quần jean nam form slim fit, chất liệu bền đẹp'
  },
  {
    id: 7,
    ten: 'Pizza Hải Sản',
    danhMuc: 'Đồ ăn',
    gia: 150000,
    soLuong: 20,
    moTa: 'Pizza hải sản size M, phô mai thơm ngon'
  },
  {
    id: 8,
    ten: 'Sách Tiếng Anh Giao Tiếp',
    danhMuc: 'Sách',
    gia: 120000,
    soLuong: 45,
    moTa: 'Sách học tiếng Anh giao tiếp thực tế'
  },
  {
    id: 9,
    ten: 'Tai nghe AirPods Pro',
    danhMuc: 'Điện tử',
    gia: 5500000,
    soLuong: 15,
    moTa: 'Tai nghe không dây cao cấp với chống ồn chủ động'
  },
  {
    id: 10,
    ten: 'Áo Khoác Nữ',
    danhMuc: 'Quần áo',
    gia: 450000,
    soLuong: 25,
    moTa: 'Áo khoác nữ thời trang, phong cách Hàn Quốc'
  },
  {
    id: 11,
    ten: 'Cơm Gà Xối Mỡ',
    danhMuc: 'Đồ ăn',
    gia: 45000,
    soLuong: 50,
    moTa: 'Cơm gà xối mỡ truyền thống, thơm ngon đậm đà'
  },
  {
    id: 12,
    ten: 'Sách Tư Duy Ngược',
    danhMuc: 'Sách',
    gia: 180000,
    soLuong: 35,
    moTa: 'Sách phát triển tư duy, nâng cao kỹ năng tư duy logic'
  }
];

const ACTIONS = {
  ADD_PRODUCT: 'ADD_PRODUCT',
  UPDATE_PRODUCT: 'UPDATE_PRODUCT',
  DELETE_PRODUCT: 'DELETE_PRODUCT'
};

const productReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.ADD_PRODUCT:
      return [...state, { ...action.payload, id: Date.now() }];
    
    case ACTIONS.UPDATE_PRODUCT:
      return state.map(product =>
        product.id === action.payload.id ? action.payload : product
      );
    
    case ACTIONS.DELETE_PRODUCT:
      return state.filter(product => product.id !== action.payload);
    
    default:
      return state;
  }
};


const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, dispatch] = useReducer(productReducer, initialProducts);

  const addProduct = (product) => {
    dispatch({ type: ACTIONS.ADD_PRODUCT, payload: product });
  };

  const updateProduct = (product) => {
    dispatch({ type: ACTIONS.UPDATE_PRODUCT, payload: product });
  };

  const deleteProduct = (id) => {
    dispatch({ type: ACTIONS.DELETE_PRODUCT, payload: id });
  };

  const getProductById = (id) => {
    return products.find(product => product.id === parseInt(id));
  };

  const value = {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

export default ProductContext;
