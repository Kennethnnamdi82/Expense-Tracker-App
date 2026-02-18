import React from 'react';
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';

const SummaryCard = ({ title, amount, subtitle, icon: Icon, trend, trendDirection }) => {
  const trendColor = trendDirection === 'up' ? 'text-red-500' : 'text-emerald-500';
  const trendIcon = trendDirection === 'up' ? <TrendingUp size={20} /> : <TrendingDown size={20} />;
  const bgColor = trendDirection === 'up' ? 'bg-red-50 dark:bg-red-900/20' : 'bg-emerald-50 dark:bg-emerald-900/20';

  return (
    <div className="card hover:shadow-card-hover">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400 uppercase tracking-wide mb-1">
            {title}
          </p>
          <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-3">
            ${parseFloat(amount).toFixed(2)}
          </h3>
          {subtitle && (
            <p className="text-xs md:text-sm text-neutral-500 dark:text-neutral-400 flex items-center gap-1">
              {trend && (
                <>
                  <span className={`flex items-center gap-0.5 ${trendColor}`}>
                    {trendIcon}
                    {trend}
                  </span>
                  {subtitle}
                </>
              ) || subtitle}
            </p>
          )}
        </div>
        <div className={`p-3 md:p-4 rounded-xl ${bgColor} flex-shrink-0`}>
          {Icon ? (
            <Icon className="w-6 h-6 md:w-8 md:h-8 text-primary-600 dark:text-primary-400" />
          ) : (
            <DollarSign className="w-6 h-6 md:w-8 md:h-8 text-primary-600 dark:text-primary-400" />
          )}
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
