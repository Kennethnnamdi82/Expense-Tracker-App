import React, { useState, useEffect } from 'react';
import { Search, DollarSign } from 'lucide-react';
import api from '../utils/api';

const AdminExpensesPage = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(25);
  const [total, setTotal] = useState(0);
  const [sortBy, setSortBy] = useState('-createdAt');

  useEffect(() => {
    fetchExpenses();
  }, [page, limit, sortBy, searchTerm]);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/expenses', {
        params: {
          page,
          limit,
          sort: sortBy,
          search: searchTerm
        }
      });
      setExpenses(response.data.expenses || []);
      setTotal(response.data.pagination?.total || 0);
    } catch (err) {
      setError('Failed to fetch expenses');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const pages = Math.ceil(total / limit);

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
          <h1 className="heading-primary text-4xl lg:text-5xl mb-2">All Expenses</h1>
          <p className="text-gray-600 dark:text-gray-400">View all expenses across all users</p>
        </div>

        {/* Filters */}
        <div className="card-elevated mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div>
              <label className="block text-gray-900 dark:text-white font-semibold mb-3">Search</label>
              <div className="relative">
                <Search className="absolute left-4 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search by description..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setPage(1);
                  }}
                  className="input-field pl-12"
                />
              </div>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-gray-900 dark:text-white font-semibold mb-3">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setPage(1);
                }}
                className="input-field bg-white/70 dark:bg-gray-800"
              >
                <option value="-createdAt">Newest First</option>
                <option value="createdAt">Oldest First</option>
                <option value="-amount">Highest Amount</option>
                <option value="amount">Lowest Amount</option>
              </select>
            </div>

            {/* Limit */}
            <div>
              <label className="block text-gray-900 dark:text-white font-semibold mb-3">Per Page</label>
              <select
                value={limit}
                onChange={(e) => {
                  setLimit(parseInt(e.target.value));
                  setPage(1);
                }}
                className="input-field bg-white/70 dark:bg-gray-800"
              >
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
            </div>
          </div>
        </div>

        {/* Expenses Table */}
        <div className="card-elevated">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3 mb-4">
              <DollarSign size={28} className="text-purple-600" />
              Expenses List
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Showing {expenses.length > 0 ? (page - 1) * limit + 1 : 0} to {Math.min(page * limit, total)} of {total} expenses
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
              <p className="text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          {expenses.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-white/20 dark:border-white/10">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Description</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Amount</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Category</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">User</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 dark:divide-white/5">
                  {expenses.map((expense) => (
                    <tr key={expense._id} className="hover:bg-white/30 dark:hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                        {expense.description}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">
                        ${parseFloat(expense.amount).toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/30">
                          {expense.category?.name || 'N/A'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                        {new Date(expense.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                            {expense.userId?.name?.[0]?.toUpperCase() || '?'}
                          </div>
                          <span className="text-gray-900 dark:text-white">{expense.userId?.name || 'Unknown'}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400 text-lg">No expenses found</p>
            </div>
          )}

          {/* Pagination */}
          {pages > 1 && (
            <div className="mt-8 pt-8 border-t border-white/10 dark:border-white/5">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Page <span className="font-semibold">{page}</span> of <span className="font-semibold">{pages}</span>
                </p>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setPage(Math.max(1, page - 1))}
                    disabled={page === 1}
                    className="btn-secondary disabled:opacity-50 !px-4"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setPage(Math.min(pages, page + 1))}
                    disabled={page === pages}
                    className="btn-secondary disabled:opacity-50 !px-4"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminExpensesPage;
