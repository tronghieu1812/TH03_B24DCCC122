import React, { useState, useEffect } from 'react';
import { ProductFormData, ProductCategory } from '../types';

interface ProductFormProps {
  onSubmit: (data: ProductFormData) => void;
  initialData?: ProductFormData;
}

const categories: ProductCategory[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

interface FormErrors {
  ten?: string;
  danhMuc?: string;
  gia?: string;
  soLuong?: string;
}

const ProductForm: React.FC<ProductFormProps> = ({ onSubmit, initialData }) => {
  const [formData, setFormData] = useState<ProductFormData>({
    ten: '',
    danhMuc: 'Khác',
    gia: 0,
    soLuong: 0,
    moTa: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: (name === 'gia' || name === 'soLuong') ? parseFloat(value) || 0 : value,
    }));
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (formData.ten.length < 3) {
      newErrors.ten = 'Tên sản phẩm phải có ít nhất 3 ký tự';
    }
    if (formData.gia <= 0) {
      newErrors.gia = 'Giá phải là số dương';
    }
    if (formData.soLuong <= 0 || !Number.isInteger(formData.soLuong)) {
      newErrors.soLuong = 'Số lượng phải là số nguyên dương';
    }
    if (!formData.danhMuc) {
      newErrors.danhMuc = 'Vui lòng chọn danh mục';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Tên sản phẩm:</label>
        <input type="text" name="ten" value={formData.ten} onChange={handleChange} />
        {errors.ten && <p style={{ color: 'red' }}>{errors.ten}</p>}
      </div>
      <div>
        <label>Danh mục:</label>
        <select name="danhMuc" value={formData.danhMuc} onChange={handleChange}>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        {errors.danhMuc && <p style={{ color: 'red' }}>{errors.danhMuc}</p>}
      </div>
      <div>
        <label>Giá:</label>
        <input type="number" name="gia" value={formData.gia} onChange={handleChange} />
        {errors.gia && <p style={{ color: 'red' }}>{errors.gia}</p>}
      </div>
      <div>
        <label>Số lượng:</label>
        <input type="number" name="soLuong" value={formData.soLuong} onChange={handleChange} />
        {errors.soLuong && <p style={{ color: 'red' }}>{errors.soLuong}</p>}
      </div>
      <div>
        <label>Mô tả:</label>
        <textarea name="moTa" value={formData.moTa} onChange={handleChange} />
      </div>
      <button type="submit">{initialData ? 'Cập nhật' : 'Thêm mới'}</button>
    </form>
  );
};

export default ProductForm;