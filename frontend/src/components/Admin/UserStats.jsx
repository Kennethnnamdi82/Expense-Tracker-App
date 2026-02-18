import React from 'react';
import { Users, Shield, DollarSign, TrendingUp } from 'lucide-react';

const UserStats = ({ analytics }) => {
  if (!analytics) return null;

  const stats = [
    {
      title: 'Total Users',
      value: analytics.totalUsers,
      subtitle: `${analytics.activeUsers} active`,
      icon: Users,
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      iconColor: 'text-blue-600 dark:text-blue-400'
    },
    {
      title: 'Admin Users',
      value: analytics.adminUsers,
      icon: Shield,
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      iconColor: 'text-purple-600 dark:text-purple-400'
    },
    {
      title: 'Total Expenses',
      value: analytics.totalExpenses,
      icon: TrendingUp,
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
      iconColor: 'text-emerald-600 dark:text-emerald-400'
    },
    {
      title: 'System Total',
      value: `$${parseFloat(analytics.totalExpensesAmount).toFixed(2)}`,
      icon: DollarSign,
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      iconColor: 'text-orange-600 dark:text-orange-400'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={index} className="card hover:shadow-card-hover">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400 uppercase tracking-wide mb-1">
                  {stat.title}
                </p>
                <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white">
                  {stat.value}
                </h3>
                {stat.subtitle && (
                  <p className="text-emerald-600 dark:text-emerald-400 text-sm mt-2 font-medium">
                    {stat.subtitle}
                  </p>
                )}
              </div>
              <div className={`p-3 md:p-4 rounded-xl ${stat.bgColor} flex-shrink-0`}>
                <Icon className={`w-6 h-6 md:w-8 md:h-8 ${stat.iconColor}`} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default UserStats;
