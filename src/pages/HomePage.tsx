import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import ProductList from '../components/ProductList';
import SearchBar from '../components/SearchBar';
import Filter from '../components/Filter';
import Pagination from '../components/Pagination';
import { ProductCategory } from '../types';

const ITEMS_PER_PAGE = 6;

const Home: React.FC = () => {
  const { state } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState({
    category: '' as ProductCategory | '',
    minPrice: '',
    maxPrice: '',
  });
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    return state.products
      .filter(product =>
        product.ten.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter(product =>
        filter.category ? product.danhMuc === filter.category : true
      )
      .filter(product =>
        filter.minPrice ? product.gia >= parseFloat(filter.minPrice) : true
      )
      .filter(product =>
        filter.maxPrice ? product.gia <= parseFloat(filter.maxPrice) : true
      );
  }, [state.products, searchTerm, filter]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredProducts.slice(startIndex, endIndex);
  }, [filteredProducts, currentPage]);

  return (
    <div>
      <h2>Quản lý sản phẩm</h2>
      <Link to="/add">
        <button>Thêm sản phẩm mới</button>
      </Link>
      
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <Filter filter={filter} onFilterChange={setFilter} />

      <p>Tổng số sản phẩm tìm thấy: {filteredProducts.length}</p>
      
      <ProductList products={paginatedProducts} />
      
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
};

export default Home;