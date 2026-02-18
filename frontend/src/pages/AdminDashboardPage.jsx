import React, { useState, useEffect } from 'react';
import { Activity, TrendingUp, Users, DollarSign, BarChart3, Calendar } from 'lucide-react';
import api from '../utils/api';

const AdminDashboardPage = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const COLORS = ['#8b3dff', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#06b6d4', '#6b7280'];

  useEffect(() => {
    fetchData();
  }, [selectedYear]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/admin/analytics/system');
      setAnalytics(response.data);
    } catch (err) {
      setError('Failed to fetch system analytics');
      console.error(err);
    } finally {
      setLoading(false);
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
          <button onClick={() => fetchData()} className="btn-primary mt-4">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="heading-primary text-4xl lg:text-5xl mb-2">System Analytics</h1>
          <p className="text-gray-600 dark:text-gray-400">Overall platform statistics and trends</p>
        </div>

        {/* Statistics Cards */}
        {analytics && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Total Users */}
            <div className="card-elevated">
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
                {analytics.activeUsers} active
              </p>
            </div>

            {/* Admin Users */}
            <div className="card-elevated">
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

            {/* Total Expenses */}
            <div className="card-elevated">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">Total Expenses</p>
                  <h3 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                    {analytics.totalExpenses}
                  </h3>
                </div>
                <div className="p-3 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-xl">
                  <Activity size={24} className="text-pink-600 dark:text-pink-400" />
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-4 font-medium">
                System total
              </p>
            </div>

            {/* Total Amount */}
            <div className="card-elevated">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">Total Amount</p>
                  <h3 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    ${parseFloat(analytics.totalExpensesAmount).toFixed(2)}
                  </h3>
                </div>
                <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl">
                  <DollarSign size={24} className="text-emerald-600 dark:text-emerald-400" />
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-4 font-medium">
                Total spending
              </p>
            </div>
          </div>
        )}

        {/* Summary Info */}
        <div className="card-elevated">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <BarChart3 size={28} className="text-purple-600" />
            System Overview
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white/40 dark:bg-white/5 rounded-xl border border-white/20 dark:border-white/10">
              <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-3">Average Expenses Per User</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                ${analytics && (analytics.totalExpensesAmount / analytics.totalUsers).toFixed(2)}
              </p>
            </div>

            <div className="p-6 bg-white/40 dark:bg-white/5 rounded-xl border border-white/20 dark:border-white/10">
              <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-3">Average Expenses Per Record</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                ${analytics && (analytics.totalExpensesAmount / Math.max(analytics.totalExpenses, 1)).toFixed(2)}
              </p>
            </div>

            <div className="p-6 bg-white/40 dark:bg-white/5 rounded-xl border border-white/20 dark:border-white/10">
              <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-3">Percentage Admin</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {analytics && ((analytics.adminUsers / analytics.totalUsers) * 100).toFixed(1)}%
              </p>
            </div>

            <div className="p-6 bg-white/40 dark:bg-white/5 rounded-xl border border-white/20 dark:border-white/10">
              <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-3">Active Percentage</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {analytics && ((analytics.activeUsers / analytics.totalUsers) * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
