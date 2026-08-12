import React from 'react';

export const StatusBadge = ({ status, size = 'md' }) => {
  const normalized = status.toLowerCase();

  let styleClass = 'bg-slate-100 text-slate-700 border-slate-200';

  if (normalized === 'present' || normalized === 'delivered' || normalized === 'approved' || normalized === 'active') {
    styleClass = 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/50';
  } else if (normalized === 'absent' || normalized === 'failed' || normalized === 'rejected') {
    styleClass = 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-300 dark:border-red-800/50';
  } else if (normalized === 'pending' || normalized === 'late') {
    styleClass = 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/50';
  }

  const pxClass = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';

  return (
    <span className={`inline-flex items-center font-semibold rounded-full border ${styleClass} ${pxClass}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-70"></span>
      {status}
    </span>
  );
};
