import React from 'react';

const ExpenseFilters = ({ categories, filterMonth, setFilterMonth, filterYear, setFilterYear, filterCategory, setFilterCategory, sortBy, setSortBy, setPage }) => {
  const handleMonthChange = (value) => {
    setFilterMonth(parseInt(value));
    setPage(1);
  };

  const handleYearChange = (value) => {
    setFilterYear(parseInt(value));
    setPage(1);
  };

  const handleCategoryChange = (value) => {
    setFilterCategory(value);
    setPage(1);
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    setPage(1);
  };

  return (
    <div className="card mb-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
            Month
          </label>
          <select
            value={filterMonth}
            onChange={(e) => handleMonthChange(e.target.value)}
            className="input-field"
          >
            {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
              <option key={m} value={m}>
                {new Date(2024, m - 1).toLocaleString('default', { month: 'long' })}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
            Year
          </label>
          <select
            value={filterYear}
            onChange={(e) => handleYearChange(e.target.value)}
            className="input-field"
          >
            {[2024, 2025, 2026].map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
            Category
          </label>
          <select
            value={filterCategory}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="input-field"
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={(e) => handleSortChange(e.target.value)}
            className="input-field"
          >
            <option value="-date">Newest First</option>
            <option value="date">Oldest First</option>
            <option value="-amount">Highest Amount</option>
            <option value="amount">Lowest Amount</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default ExpenseFilters;
