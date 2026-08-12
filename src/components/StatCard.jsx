import React from 'react';

export const StatCard = ({
  title,
  value,
  subtitle,
  icon,
  highlight = false,
  trend,
  progress
}) => {
  return (
    <div className={`
      bg-white dark:bg-slate-900 border rounded-2xl p-5 transition-all shadow-sm hover:shadow-md relative overflow-hidden
      ${highlight 
        ? 'border-red-200 dark:border-red-900/50 ring-1 ring-red-500/20 bg-red-50/30 dark:bg-red-950/10' 
        : 'border-slate-100 dark:border-slate-800'}
    `}>
      <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-3">
        <span className="text-xs font-semibold uppercase tracking-wider">{title}</span>
        <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
          {icon}
        </div>
      </div>

      <div className="flex items-baseline justify-between">
        <div className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {value}
        </div>
        {trend && (
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
            {trend}
          </span>
        )}
      </div>

      {subtitle && (
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">{subtitle}</p>
      )}

      {progress !== undefined && (
        <div className="mt-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-indigo-500 to-purple-600 h-full rounded-full transition-all duration-500" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}
    </div>
  );
};
