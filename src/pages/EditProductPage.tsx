import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import { useProducts } from '../context/ProductContext';
import { ProductFormData } from '../types';

const EditProduct: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { state, dispatch } = useProducts();
  const navigate = useNavigate();

  const productToEdit = state.products.find(p => p.id === Number(id));

  if (!productToEdit) {
    return <div>Không tìm thấy sản phẩm.</div>;
  }

  const { id: productId, ...initialData } = productToEdit;

  const handleSubmit = (data: ProductFormData) => {
    dispatch({
      type: 'UPDATE_PRODUCT',
      payload: { id: productId, ...data },
    });
    alert('Cập nhật sản phẩm thành công!');
    navigate('/');
  };

  return (
    <div>
      <h2>Chỉnh sửa sản phẩm</h2>
      <ProductForm onSubmit={handleSubmit} initialData={initialData} />
    </div>
  );
};

export default EditProduct;