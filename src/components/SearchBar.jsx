import React from 'react';
import { Search, Filter } from 'lucide-react';
import '../styles/SearchBar.css';

function SearchBar({ searchTerm, onSearchChange, filterStatus, onFilterChange }) {
  return (
    <div className="search-bar">
      <div className="search-input-container">
        <Search className="search-icon" />
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>
      
      <div className="filter-container">
        <Filter className="filter-icon" />
        <select
          value={filterStatus}
          onChange={(e) => onFilterChange(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Tasks</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>
    </div>
  );
}

export default SearchBar;