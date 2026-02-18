import React from 'react';
import { BarChart3, DollarSign, Tag, Shield, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const menuItems = [
    { name: 'Dashboard', icon: BarChart3, path: '/dashboard' },
    { name: 'Expenses', icon: DollarSign, path: '/expenses' },
    { name: 'Categories', icon: Tag, path: '/categories' },
  ];

  const adminMenuItems = [
    { name: 'Admin Panel', icon: Shield, path: '/admin' },
  ];

  const handleNavigate = (path) => {
    navigate(path);
    onClose?.();
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    onClose?.();
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-40 backdrop-blur-sm"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`fixed md:relative left-0 top-0 h-full w-64 bg-white dark:bg-neutral-800 border-r border-neutral-200 dark:border-neutral-700 transform transition-transform duration-300 ease-in-out z-50 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}>
        <div className="p-6 h-full flex flex-col">
          <h2 className="text-xl font-bold gradient-text mb-8">
            Menu
          </h2>

          {/* Main Menu */}
          <nav className="space-y-1 mb-8 flex-1">
            {menuItems.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavigate(item.path)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all font-medium text-left"
                >
                  <Icon size={20} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>

          {/* Admin Menu */}
          {user?.role === 'admin' && (
            <>
              <div className="border-t border-neutral-200 dark:border-neutral-700 mb-6 pt-6">
                <p className="text-xs font-semibold text-neutral-600 dark:text-neutral-400 uppercase mb-3 px-4">
                  Admin
                </p>
                <nav className="space-y-1">
                  {adminMenuItems.map(item => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.path}
                        onClick={() => handleNavigate(item.path)}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all font-medium text-left"
                      >
                        <Icon size={20} />
                        <span>{item.name}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </>
          )}

          {/* Bottom Section */}
          <div className="border-t border-neutral-200 dark:border-neutral-700 pt-6 space-y-4">
            {/* User Info */}
            <div className="px-4 py-3 bg-neutral-50 dark:bg-neutral-700/50 rounded-lg">
              <p className="text-xs font-semibold text-neutral-600 dark:text-neutral-400 uppercase mb-2">
                Logged in as
              </p>
              <p className="font-semibold text-neutral-900 dark:text-white text-sm">
                {user?.name}
              </p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                {user?.role === 'admin' ? '👑 Administrator' : '👤 User'}
              </p>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all font-medium text-left"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
