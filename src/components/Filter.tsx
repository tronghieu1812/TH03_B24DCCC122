import React from 'react';
import { ProductCategory } from '../types';

interface FilterCriteria {
  category: ProductCategory | '';
  minPrice: string;
  maxPrice: string;
}

interface FilterProps {
  filter: FilterCriteria;
  onFilterChange: (filter: FilterCriteria) => void;
}

const categories: ProductCategory[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

const Filter: React.FC<FilterProps> = ({ filter, onFilterChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    onFilterChange({
      ...filter,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div style={{ margin: '10px 0' }}>
      <select name="category" value={filter.category} onChange={handleChange}>
        <option value="">Tất cả danh mục</option>
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      <input
        type="number"
        name="minPrice"
        placeholder="Giá từ"
        value={filter.minPrice}
        onChange={handleChange}
        style={{ marginLeft: '10px' }}
      />
      <input
        type="number"
        name="maxPrice"
        placeholder="Giá đến"
        value={filter.maxPrice}
        onChange={handleChange}
        style={{ marginLeft: '10px' }}
      />
    </div>
  );
};

export default Filter;