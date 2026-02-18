import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { TrendingUp, PieChart, Lock, Users } from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    navigate('/dashboard');
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              ExpenseTracker
            </h1>
            <div className="space-x-4">
              <button
                onClick={() => navigate('/login')}
                className="btn-secondary"
              >
                Login
              </button>
              <button
                onClick={() => navigate('/register')}
                className="btn-primary"
              >
                Register
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Track Your Expenses Effortlessly
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Take control of your finances with our intuitive expense tracker. Categorize, analyze, and optimize your spending habits.
          </p>
          <button
            onClick={() => navigate('/register')}
            className="btn-primary text-lg px-8 py-3"
          >
            Get Started Now
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white dark:bg-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-16">
            Powerful Features
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="card">
              <div className="flex justify-center mb-4">
                <TrendingUp size={48} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center mb-2">
                Analytics
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-center">
                Get detailed insights into your spending patterns with visual charts and reports.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card">
              <div className="flex justify-center mb-4">
                <PieChart size={48} className="text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center mb-2">
                Categorization
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-center">
                Organize expenses by categories to understand where your money is going.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card">
              <div className="flex justify-center mb-4">
                <Lock size={48} className="text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center mb-2">
                Secure
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-center">
                Your data is encrypted and secure with JWT authentication.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="card">
              <div className="flex justify-center mb-4">
                <Users size={48} className="text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center mb-2">
                Multi-User
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-center">
                Support for multiple users with admin controls and role-based access.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Finances?
          </h2>
          <button
            onClick={() => navigate('/register')}
            className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition duration-200"
          >
            Create Your Free Account
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
