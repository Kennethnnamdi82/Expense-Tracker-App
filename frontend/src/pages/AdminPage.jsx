import React, { useState, useEffect } from 'react';
import { Trash2, Lock, Unlock, Users, BarChart3, TrendingUp, Activity } from 'lucide-react';
import api from '../utils/api';

const AdminPage = () => {
  const [users, setUsers] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchData();
  }, [page, limit]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [usersRes, analyticsRes] = await Promise.all([
        api.get(`/admin/users?page=${page}&limit=${limit}`),
        api.get('/admin/analytics/system')
      ]);

      setUsers(usersRes.data.users || []);
      setTotal(usersRes.data.pagination?.total || 0);
      setAnalytics(analyticsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch admin data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user? All their data will be permanent')) {
      try {
        await api.delete(`/admin/users/${userId}`);
        fetchData();
      } catch (err) {
        alert('Failed to delete user: ' + (err.response?.data?.message || 'Unknown error'));
      }
    }
  };

  const handleToggleStatus = async (userId) => {
    try {
      await api.put(`/admin/users/${userId}/status`);
      fetchData();
    } catch (err) {
      alert('Failed to update user status: ' + (err.response?.data?.message || 'Unknown error'));
    }
  };

  const handleChangeRole = async (userId, newRole) => {
    if (!window.confirm(`Are you sure you want to change this user's role to ${newRole}?`)) {
      return;
    }

    try {
      await api.put(`/admin/users/${userId}/role`, { role: newRole });
      fetchData();
    } catch (err) {
      alert('Failed to update user role: ' + (err.response?.data?.message || 'Unknown error'));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-300/30 border-t-purple-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 max-w-2xl mx-auto">
        <div className="card border-red-500/30 bg-red-500/5">
          <p className="text-red-600 dark:text-red-400 font-semibold">Error:</p>
          <p className="text-red-600 dark:text-red-400 mt-2">{error}</p>
          <button
            onClick={() => { setError(null); fetchData(); }}
            className="btn-primary mt-4"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const pages = Math.ceil(total / limit);

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="heading-primary text-4xl lg:text-5xl mb-2">Admin Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage users and system analytics</p>
        </div>

        {/* Statistics Cards */}
        {analytics && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Total Users Card */}
            <div className="card-elevated group cursor-default">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">Total Users</p>
                  <h3 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">
                    {analytics.totalUsers}
                  </h3>
                </div>
                <div className="p-3 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-xl">
                  <Users size={24} className="text-purple-600 dark:text-purple-400" />
                </div>
              </div>
              <p className="text-green-600 dark:text-green-400 text-sm mt-4 font-medium">
                {analytics.activeUsers} active users
              </p>
            </div>

            {/* Admin Users Card */}
            <div className="card-elevated group cursor-default">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">Admin Users</p>
                  <h3 className="text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                    {analytics.adminUsers}
                  </h3>
                </div>
                <div className="p-3 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-xl">
                  <TrendingUp size={24} className="text-amber-600 dark:text-amber-400" />
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-4 font-medium">
                Privileged accounts
              </p>
            </div>

            {/* Total Expenses Card */}
            <div className="card-elevated group cursor-default">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">Total Expenses</p>
                  <h3 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                    {analytics.totalExpenses}
                  </h3>
                </div>
                <div className="p-3 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-xl">
                  <BarChart3 size={24} className="text-pink-600 dark:text-pink-400" />
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-4 font-medium">
                Total records
              </p>
            </div>

            {/* System Total Card */}
            <div className="card-elevated group cursor-default">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">System Total</p>
                  <h3 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    ${parseFloat(analytics.totalExpensesAmount).toFixed(2)}
                  </h3>
                </div>
                <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl">
                  <Activity size={24} className="text-emerald-600 dark:text-emerald-400" />
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-4 font-medium">
                Total amount
              </p>
            </div>
          </div>
        )}

        {/* Users Management Table */}
        <div className="card-elevated">
          <div className="mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <Users size={28} className="text-purple-600" />
              Users Management
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
              Showing {users.length > 0 ? (page - 1) * limit + 1 : 0} to {Math.min(page * limit, total)} of {total} users
            </p>
          </div>

          {users.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-white/20 dark:border-white/10">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Name</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Email</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Role</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 dark:divide-white/5">
                  {users.map((user, idx) => (
                    <tr key={user._id} className="hover:bg-white/30 dark:hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                            {user.name?.[0]?.toUpperCase() || '?'}
                          </div>
                          {user.name}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                        {user.email}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <select
                          value={user.role}
                          onChange={(e) => handleChangeRole(user._id, e.target.value)}
                          className="input-field text-sm py-2 bg-white/40 dark:bg-white/5"
                        >
                          <option value="user">User</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${user.isActive
                            ? 'bg-emerald-500/20 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                            : 'bg-red-500/20 dark:bg-red-500/10 text-red-700 dark:text-red-300 border border-red-500/30'
                            }`}
                        >
                          {user.isActive ? 'Active' : 'Suspended'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleToggleStatus(user._id)}
                            className={`p-2 rounded-lg transition backdrop-blur-sm ${user.isActive
                              ? 'text-red-600 hover:bg-red-500/20 dark:hover:bg-red-500/10'
                              : 'text-emerald-600 hover:bg-emerald-500/20 dark:hover:bg-emerald-500/10'
                              }`}
                            title={user.isActive ? 'Suspend user' : 'Activate user'}
                          >
                            {user.isActive ? <Lock size={18} /> : <Unlock size={18} />}
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user._id)}
                            className="p-2 rounded-lg text-red-600 hover:bg-red-500/20 dark:hover:bg-red-500/10 transition backdrop-blur-sm"
                            title="Delete user"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400 text-lg">No users found</p>
            </div>
          )}

          {/* Pagination */}
          {pages > 1 && (
            <div className="mt-8 pt-8 border-t border-white/10 dark:border-white/5">
              <div className="flex flex-col gap-6">
                {/* Page Info and Limit Selector */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      Page <span className="font-semibold text-gray-900 dark:text-white">{page}</span> of <span className="font-semibold text-gray-900 dark:text-white">{pages}</span> •
                      Total: <span className="font-semibold text-gray-900 dark:text-white">{total}</span> users
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="text-sm text-gray-600 dark:text-gray-400">Users per page:</label>
                    <select
                      value={limit}
                      onChange={(e) => {
                        setLimit(parseInt(e.target.value));
                        setPage(1);
                      }}
                      className="input-field !px-3 !py-2 text-sm bg-white/40 dark:bg-white/5 w-20"
                    >
                      <option value="5">5</option>
                      <option value="10">10</option>
                      <option value="25">25</option>
                      <option value="50">50</option>
                    </select>
                  </div>
                </div>

                {/* Navigation Buttons */}
                <div className="flex flex-wrap gap-2 items-center justify-center sm:justify-start">
                  <button
                    onClick={() => setPage(1)}
                    disabled={page === 1}
                    className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed !px-3"
                    title="First page"
                  >
                    «
                  </button>

                  <button
                    onClick={() => setPage(Math.max(1, page - 1))}
                    disabled={page === 1}
                    className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed !px-4"
                  >
                    Previous
                  </button>

                  {/* Dynamic Page Buttons */}
                  {(() => {
                    const startPage = Math.max(1, page - 2);
                    const endPage = Math.min(pages, startPage + 4);
                    const adjustedStart = Math.max(1, endPage - 4);

                    return Array.from({ length: Math.min(5, pages) }, (_, i) => {
                      const pageNum = adjustedStart + i;
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setPage(pageNum)}
                          className={`px-4 py-2 rounded-lg font-semibold transition-all ${page === pageNum
                            ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-lg'
                            : 'bg-white/20 dark:bg-white/10 text-gray-900 dark:text-white hover:bg-white/30 dark:hover:bg-white/20'
                            }`}
                        >
                          {pageNum}
                        </button>
                      );
                    });
                  })()}

                  <button
                    onClick={() => setPage(Math.min(pages, page + 1))}
                    disabled={page === pages}
                    className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed !px-4"
                  >
                    Next
                  </button>

                  <button
                    onClick={() => setPage(pages)}
                    disabled={page === pages}
                    className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed !px-3"
                    title="Last page"
                  >
                    »
                  </button>

                  {/* Jump to Page Input */}
                  <div className="flex items-center gap-2 ml-4 pl-4 border-l border-white/20 dark:border-white/10">
                    <label className="text-sm text-gray-600 dark:text-gray-400">Jump to:</label>
                    <input
                      type="number"
                      min="1"
                      max={pages}
                      defaultValue={page}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          const pageNum = Math.max(1, Math.min(pages, parseInt(e.target.value) || 1));
                          setPage(pageNum);
                        }
                      }}
                      className="input-field !px-3 !py-2 text-sm bg-white/40 dark:bg-white/5 w-16"
                      placeholder="1"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
