import React, { useState, useEffect } from 'react';
import { Tag, Plus, Trash2 } from 'lucide-react';
import api from '../utils/api';

const AdminCategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/categories');
      setCategories(response.data.categories || []);
    } catch (err) {
      setError('Failed to fetch categories');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await api.delete(`/categories/${categoryId}`);
        setCategories(categories.filter(c => c._id !== categoryId));
      } catch (err) {
        alert('Failed to delete category: ' + (err.response?.data?.message || 'Unknown error'));
      }
    }
  };

  const filteredCategories = categories.filter(cat => {
    const matchSearch = cat.name.toLowerCase().includes(searchTerm.toLowerCase());
    if (filterType === 'system') return matchSearch && !cat.userId;
    if (filterType === 'user') return matchSearch && cat.userId;
    return matchSearch;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-300/30 border-t-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="heading-primary text-4xl lg:text-5xl mb-2">All Categories</h1>
          <p className="text-gray-600 dark:text-gray-400">View system and user categories</p>
        </div>

        {/* Filters */}
        <div className="card-elevated mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div>
              <label className="block text-gray-900 dark:text-white font-semibold mb-3">Search</label>
              <input
                type="text"
                placeholder="Search categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field"
              />
            </div>

            {/* Filter */}
            <div>
              <label className="block text-gray-900 dark:text-white font-semibold mb-3">Filter</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="input-field bg-white/70 dark:bg-gray-800"
              >
                <option value="all">All Categories</option>
                <option value="system">System Only</option>
                <option value="user">User Only</option>
              </select>
            </div>

            {/* Stats */}
            <div>
              <label className="block text-gray-900 dark:text-white font-semibold mb-3">Summary</label>
              <div className="bg-white/40 dark:bg-white/5 rounded-xl p-3 border border-white/20 dark:border-white/10">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Total: <span className="font-bold text-gray-900 dark:text-white">{filteredCategories.length}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="card-elevated">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3 mb-8">
            <Tag size={28} className="text-purple-600" />
            Categories
          </h2>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
              <p className="text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          {filteredCategories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCategories.map((category) => (
                <div
                  key={category._id}
                  className="card hover:shadow-glass-lg transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-lg font-bold"
                        style={{ backgroundColor: category.color || '#8b3dff' }}
                      >
                        {category.name[0].toUpperCase()}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                          {category.name}
                        </h3>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                          {!category.userId ? 'System' : 'User'}
                        </p>
                      </div>
                    </div>

                    {category.userId && (
                      <button
                        onClick={() => handleDeleteCategory(category._id)}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-500/20 dark:hover:bg-red-500/10 transition"
                        title="Delete category"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: category.color || '#8b3dff' }}
                    ></div>
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      {category.color || '#8b3dff'}
                    </span>
                  </div>

                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Created: {new Date(category.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Tag size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                {searchTerm ? 'No categories match your search' : 'No categories found'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminCategoriesPage;
