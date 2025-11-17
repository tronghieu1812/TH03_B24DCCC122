import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useProducts } from '../context/ProductContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { dispatch } = useProducts();

  const handleDelete = () => {
    if (window.confirm(`Bạn có chắc muốn xóa sản phẩm "${product.ten}" không?`)) {
      dispatch({ type: 'DELETE_PRODUCT', payload: product.id });
    }
  };

  return (
    <div style={{ border: '1px solid black', margin: '10px', padding: '10px' }}>
      <h3>{product.ten}</h3>
      <p>Danh mục: {product.danhMuc}</p>
      <p>Giá: {product.gia.toLocaleString()} VND</p>
      <p>Số lượng: {product.soLuong}</p>
      <Link to={`/products/${product.id}`}>
        <button>Xem chi tiết</button>
      </Link>
      <Link to={`/edit/${product.id}`}>
        <button>Chỉnh sửa</button>
      </Link>
      <button onClick={handleDelete}>Xóa</button>
    </div>
  );
};

export default ProductCard;