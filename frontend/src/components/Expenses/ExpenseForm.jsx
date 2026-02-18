import React from 'react';
import { Plus, X } from 'lucide-react';

const ExpenseForm = ({ formData, setFormData, categories, onSubmit, onCancel, editingId }) => {
  return (
    <div className="card-elevated mb-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white flex items-center gap-3">
          <div className="p-2.5 bg-gradient-primary rounded-lg">
            <Plus size={24} className="text-white" />
          </div>
          {editingId ? 'Edit Expense' : 'Add New Expense'}
        </h2>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Amount Input */}
          <div className="form-group">
            <label className="form-label required">
              Amount
            </label>
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-neutral-500 dark:text-neutral-400 font-semibold text-lg">
                $
              </span>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="input-field pl-8"
                placeholder="0.00"
                required
              />
            </div>
          </div>

          {/* Category Select */}
          <div className="form-group">
            <label className="form-label required">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="input-field"
              required
            >
              <option value="">Select a category</option>
              {categories.length > 0 ? (
                categories.map(cat => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))
              ) : (
                <option disabled>No categories available</option>
              )}
            </select>
            {categories.length === 0 && (
              <p className="form-error">
                No categories found. Please create one first.
              </p>
            )}
          </div>

          {/* Description Input */}
          <div className="form-group md:col-span-2">
            <label className="form-label required">
              Description
            </label>
            <input
              type="text"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input-field"
              placeholder="What did you spend money on?"
              required
            />
          </div>

          {/* Date Input */}
          <div className="form-group md:col-span-2">
            <label className="form-label">
              Date
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="input-field"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-neutral-200 dark:border-neutral-700">
          <button
            type="submit"
            className="btn-primary flex items-center justify-center gap-2 order-2 sm:order-1"
          >
            <Plus size={20} />
            {editingId ? 'Update Expense' : 'Add Expense'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="btn-secondary flex items-center justify-center gap-2 order-1 sm:order-2"
          >
            <X size={20} />
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ExpenseForm;
