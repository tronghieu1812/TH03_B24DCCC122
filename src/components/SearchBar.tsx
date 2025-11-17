import React from 'react';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, onSearchChange }) => {
  return (
    <input
      type="text"
      placeholder="Tìm kiếm theo tên sản phẩm..."
      value={searchTerm}
      onChange={(e) => onSearchChange(e.target.value)}
      style={{ width: '300px', padding: '5px', margin: '10px 0' }}
    />
  );
};

export default SearchBar;