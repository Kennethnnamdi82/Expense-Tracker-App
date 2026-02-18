import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, BarChart3, DollarSign, Tag, Shield, Zap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../Common/ThemeToggle';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navItems = user?.role === 'admin'
    ? [
      { label: 'Admin Dashboard', path: '/admin/dashboard', icon: BarChart3 },
      { label: 'All Expenses', path: '/admin/expenses', icon: DollarSign },
      { label: 'All Categories', path: '/admin/categories', icon: Tag },
      { label: 'Users', path: '/admin', icon: Shield },
    ]
    : [
      { label: 'Dashboard', path: '/dashboard', icon: BarChart3 },
      { label: 'Expenses', path: '/expenses', icon: DollarSign },
      { label: 'Categories', path: '/categories', icon: Tag },
    ];

  return (
    <nav className="sticky top-0 z-40 card-glass border-b border-neutral-200 dark:border-neutral-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer transition-transform duration-300 hover:scale-105" onClick={() => navigate('/dashboard')}>
            <div className="p-2 bg-gradient-primary rounded-lg shadow-md">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="hidden sm:inline font-bold text-lg gradient-text">ExpenseTracker</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700/50 transition-all duration-200 font-medium text-sm"
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className="h-6 w-px bg-neutral-300 dark:bg-neutral-600 mx-2"></div>

            <ThemeToggle />

            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-neutral-100 dark:bg-neutral-700/50">
              <span className="text-sm text-neutral-900 dark:text-white font-semibold">{user?.name}</span>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200 font-medium text-sm"
            >
              <LogOut size={18} />
              <span>Exit</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <ThemeToggle />
            <button onClick={toggleMenu} className="text-neutral-700 dark:text-neutral-300 p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700/50 rounded-lg transition-all">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-neutral-200 dark:border-neutral-700 animate-slide-in-down">
            <div className="space-y-1 pt-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.path}
                    onClick={() => {
                      navigate(item.path);
                      setIsOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-neutral-700 dark:text-neutral-300 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all font-medium"
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              <div className="px-4 py-3 border-t border-neutral-200 dark:border-neutral-700 mt-4">
                <p className="text-xs text-neutral-600 dark:text-neutral-400 font-medium mb-3">{user?.name}</p>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-all font-medium"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
