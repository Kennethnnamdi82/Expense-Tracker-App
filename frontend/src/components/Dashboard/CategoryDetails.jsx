import React from 'react';

const CategoryDetails = ({ categories }) => {
  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4', '#6B7280'];

  if (!categories || categories.length === 0) {
    return (
      <div className="card">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Category Details
        </h3>
        <p className="text-gray-600 dark:text-gray-400">No categories to display</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        Category Details
      </h3>
      <div className="space-y-3">
        {categories.map((cat, index) => (
          <div key={cat.id} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div
                className="w-4 h-4 rounded"
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              ></div>
              <span className="text-gray-700 dark:text-gray-300">{cat.name}</span>
            </div>
            <div className="text-right">
              <p className="font-semibold text-gray-900 dark:text-white">
                ${parseFloat(cat.amount).toFixed(2)}
              </p>
              <p className="text-sm text-gray-500">{cat.percentage}%</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryDetails;
