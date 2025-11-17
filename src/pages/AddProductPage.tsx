import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import { useProducts } from '../context/ProductContext';
import { ProductFormData } from '../types';

const AddProduct: React.FC = () => {
  const { dispatch } = useProducts();
  const navigate = useNavigate();

  const handleSubmit = (data: ProductFormData) => {
    dispatch({ type: 'ADD_PRODUCT', payload: data });
    alert('Thêm sản phẩm thành công!');
    navigate('/');
  };

  return (
    <div>
      <h2>Thêm sản phẩm mới</h2>
      <ProductForm onSubmit={handleSubmit} />
    </div>
  );
};

export default AddProduct;