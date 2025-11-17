import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { Product } from '../types';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { state } = useProducts();
  const product = state.products.find((p: Product) => p.id === Number(id));

  if (!product) {
    return <div>Không tìm thấy sản phẩm.</div>;
  }

  return (
    <div>
      <h2>Chi tiết sản phẩm</h2>
      <h3>{product.ten}</h3>
      <p><strong>ID:</strong> {product.id}</p>
      <p><strong>Danh mục:</strong> {product.danhMuc}</p>
      <p><strong>Giá:</strong> {product.gia.toLocaleString()} VND</p>
      <p><strong>Số lượng:</strong> {product.soLuong}</p>
      <p><strong>Mô tả:</strong> {product.moTa}</p>
      
      <Link to="/">
        <button>Quay lại trang chủ</button>
      </Link>
    </div>
  );
};

export default ProductDetailPage;