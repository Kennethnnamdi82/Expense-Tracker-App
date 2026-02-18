import React, { useState, useEffect } from 'react';
import { BarChart, Bar, PieChart, Pie, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../utils/api';

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [monthlyData, setMonthlyData] = useState(null);
  const [categoryData, setCategoryData] = useState(null);
  const [yearlyData, setYearlyData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(new Date());

  const COLORS = ['#8b3dff', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#06b6d4', '#6b7280'];

  useEffect(() => {
    fetchData();
  }, [selectedMonth]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const month = selectedMonth.getMonth() + 1;
      const year = selectedMonth.getFullYear();

      const [summaryRes, monthlyRes, categoryRes, yearlyRes] = await Promise.all([
        api.get('/analytics/dashboard/summary'),
        api.get(`/analytics/monthly?month=${month}&year=${year}`),
        api.get(`/analytics/category?month=${month}&year=${year}`),
        api.get(`/analytics/yearly?year=${year}`)
      ]);

      setSummary(summaryRes.data);
      setMonthlyData(monthlyRes.data);
      setCategoryData(categoryRes.data);
      setYearlyData(yearlyRes.data);
    } catch (err) {
      setError('Failed to fetch analytics data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePreviousMonth = () => {
    setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1));
  };

  const monthName = selectedMonth.toLocaleString('default', { month: 'long', year: 'numeric' });
  const categoryChartData = categoryData?.categories || [];
  const yearlyChartData = yearlyData?.monthlyTrends || [];

  const trendColor = summary?.trendDirection === 'up' ? 'text-red-500' : 'text-emerald-500';
  const trendIcon = summary?.trendDirection === 'up' ? <TrendingUp size={24} /> : <TrendingDown size={24} />;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-primary-500 border-transparent border-t-primary-600 mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 m-4 bg-red-500/20 border border-red-400/50 rounded-2xl text-red-600 dark:text-red-400">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="animate-fade-in-up">
        <h1 className="heading-primary mb-2">Financial Analytics</h1>
        <p className="text-gray-600 dark:text-gray-400">Track and manage your expenses with advanced analytics</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
        {/* Current Month */}
        <div className="card-elevated group cursor-pointer">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-3">This Month</p>
              <h3 className="heading-secondary text-2xl mb-2">
                ${parseFloat(summary?.currentMonth.total || 0).toFixed(2)}
              </h3>
              <p className="text-gray-500 dark:text-gray-500 text-xs font-medium">
                {summary?.currentMonth.count} transactions
              </p>
            </div>
            <div className="p-3 rounded-xl bg-primary-500/20 group-hover:bg-primary-500/30 transition-colors duration-300">
              <DollarSign className="text-primary-600" size={24} />
            </div>
          </div>
        </div>

        {/* Previous Month */}
        <div className="card-elevated group cursor-pointer">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-3">Last Month</p>
              <h3 className="heading-secondary text-2xl mb-2">
                ${parseFloat(summary?.previousMonth.total || 0).toFixed(2)}
              </h3>
              <p className="text-gray-500 dark:text-gray-500 text-xs font-medium">
                {summary?.previousMonth.count} transactions
              </p>
            </div>
            <div className="p-3 rounded-xl bg-secondary-500/20 group-hover:bg-secondary-500/30 transition-colors duration-300">
              <Calendar className="text-secondary-600" size={24} />
            </div>
          </div>
        </div>

        {/* Trend */}
        <div className="card-elevated">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-3">Trend</p>
              <h3 className={`heading-secondary text-2xl mb-2 ${trendColor}`}>
                {summary?.trend || 0}%
              </h3>
              <p className="text-gray-500 dark:text-gray-500 text-xs font-medium">
                compared to last month
              </p>
            </div>
            <div className={`p-3 rounded-xl ${summary?.trendDirection === 'up' ? 'bg-red-500/20' : 'bg-emerald-500/20'}`}>
              {trendIcon}
            </div>
          </div>
        </div>

        {/* Yearly Total */}
        <div className="card-elevated group cursor-pointer">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-3">Yearly Total</p>
              <h3 className="heading-secondary text-2xl mb-2">
                ${parseFloat(yearlyData?.totalAmount || 0).toFixed(2)}
              </h3>
              <p className="text-gray-500 dark:text-gray-500 text-xs font-medium">
                ${parseFloat(yearlyData?.averageAmount || 0).toFixed(2)}/month avg
              </p>
            </div>
            <div className="p-3 rounded-xl bg-amber-500/20 group-hover:bg-amber-500/30 transition-colors duration-300">
              <TrendingUp className="text-amber-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Month Selector */}
      <div className="card-elevated animate-fade-in-up" style={{animationDelay: '0.2s'}}>
        <div className="flex items-center justify-between">
          <button
            onClick={handlePreviousMonth}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-white/20 dark:hover:bg-white/10 transition-all"
          >
            <ChevronLeft size={20} />
            <span className="text-sm font-medium">Previous</span>
          </button>

          <h2 className="heading-secondary text-center">
            {monthName}
          </h2>

          <button
            onClick={handleNextMonth}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-white/20 dark:hover:bg-white/10 transition-all"
          >
            <span className="text-sm font-medium">Next</span>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
        {/* Pie Chart */}
        {categoryChartData.length > 0 && (
          <div className="card-elevated">
            <h3 className="heading-tertiary mb-6">Category Breakdown</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryChartData}
                  dataKey="amount"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ name, percentage }) => `${name} ${parseFloat(percentage).toFixed(0)}%`}
                >
                  {categoryChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Category Details */}
        {categoryChartData.length > 0 && (
          <div className="card-elevated">
            <h3 className="heading-tertiary mb-6">Expense Details</h3>
            <div className="space-y-4 max-h-72 overflow-y-auto">
              {categoryChartData.map((cat, index) => (
                <div
                  key={cat.id}
                  className="flex items-center justify-between p-4 bg-white/10 dark:bg-white/5 rounded-xl hover:bg-white/20 dark:hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    ></div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{cat.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{cat.count} items</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900 dark:text-white">
                      ${parseFloat(cat.amount).toFixed(2)}
                    </p>
                    <p className="text-xs text-primary-600 dark:text-primary-400 font-semibold">
                      {cat.percentage}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Yearly Trend Chart */}
      {yearlyChartData.length > 0 && (
        <div className="card-elevated animate-fade-in-up" style={{animationDelay: '0.4s'}}>
          <h3 className="heading-tertiary mb-6">Yearly Spending Trend</h3>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={yearlyChartData}>
              <defs>
                <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b3dff" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#8b3dff" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis
                dataKey="month"
                stroke="#9ca3af"
                label={{ value: 'Month', position: 'insideBottomRight', offset: -5 }}
              />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.8)',
                  border: '1px solid rgba(139, 61, 255, 0.3)',
                  borderRadius: '12px',
                  color: '#fff'
                }}
                formatter={(value) => `$${value.toFixed(2)}`}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#8b3dff"
                strokeWidth={3}
                dot={{ fill: '#8b3dff', r: 5 }}
                activeDot={{ r: 7 }}
                fill="url(#colorAmount)"
                name="Monthly Spending"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
