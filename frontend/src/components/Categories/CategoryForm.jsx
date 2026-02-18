import React from 'react';
import { Plus } from 'lucide-react';

const CategoryForm = ({ formData, setFormData, onSubmit, onCancel, editingId }) => {
  return (
    <div className="card-elevated mb-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 bg-gradient-primary rounded-lg">
          <Plus size={24} className="text-white" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white">
          {editingId ? 'Edit Category' : 'Add New Category'}
        </h2>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Category Name */}
          <div className="md:col-span-2 form-group">
            <label className="form-label required">
              Category Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input-field"
              placeholder="e.g., Coffee, Groceries, Transport"
              required
            />
          </div>

          {/* Color Picker */}
          <div className="form-group">
            <label className="form-label required">
              Color
            </label>
            <div className="flex gap-2">
              <input
                type="color"
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                className="h-12 w-16 rounded-lg border-2 border-neutral-300 dark:border-neutral-600 cursor-pointer hover:border-primary-500 transition-all"
                title="Pick a color"
              />
              <input
                type="text"
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                className="input-field flex-1 font-mono text-sm"
                placeholder="#3B82F6"
              />
            </div>
          </div>

          {/* Icon Select */}
          <div className="md:col-span-3 form-group">
            <label className="form-label required">
              Icon
            </label>
            <select
              value={formData.icon}
              onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
              className="input-field"
            >
              <option value="tag">📌 Tag</option>
              <option value="utensils">🍽️ Food & Dining</option>
              <option value="car">🚗 Transport</option>
              <option value="music">🎬 Entertainment</option>
              <option value="zap">⚡ Utilities</option>
              <option value="activity">💪 Health & Fitness</option>
              <option value="shopping-bag">🛍️ Shopping</option>
              <option value="book">📚 Education</option>
            </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-neutral-200 dark:border-neutral-700">
          <button type="submit" className="btn-primary order-2 sm:order-1 sm:flex-1">
            {editingId ? 'Update Category' : 'Add Category'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="btn-secondary order-1 sm:order-2 sm:flex-1"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CategoryForm;
