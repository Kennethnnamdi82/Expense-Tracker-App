import React from 'react';
import { Trash2, Edit2 } from 'lucide-react';

const CategoryGrid = ({ categories, onEdit, onDelete, onCreateFirst }) => {
  if (categories.length === 0) {
    return (
      <div className="card text-center py-12">
        <div className="mb-4">
          <p className="text-neutral-600 dark:text-neutral-400 text-lg mb-6">No custom categories yet</p>
          <button
            onClick={onCreateFirst}
            className="btn-primary"
          >
            Create First Category
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map(category => (
        <div
          key={category._id}
          className="card-interactive group"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3 flex-1">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-lg flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: category.color + '15', color: category.color }}
              >
                📦
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white truncate">
                  {category.name}
                </h3>
              </div>
            </div>
            <div className="flex gap-2 ml-2 flex-shrink-0">
              <button
                onClick={() => onEdit(category)}
                className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all duration-200 text-blue-600 dark:text-blue-400 hover:shadow-sm"
                title="Edit category"
              >
                <Edit2 size={18} />
              </button>
              <button
                onClick={() => onDelete(category._id)}
                className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-200 text-red-600 dark:text-red-400 hover:shadow-sm"
                title="Delete category"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-100 dark:border-neutral-700">
            <div className="flex items-center gap-3">
              <div
                className="w-6 h-6 rounded-lg flex-shrink-0 shadow-sm"
                style={{ backgroundColor: category.color }}
              ></div>
              <span className="text-xs font-mono text-neutral-600 dark:text-neutral-400">
                {category.color}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategoryGrid;
