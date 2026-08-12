import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/StatusBadge';
import { 
  MessageSquare, 
  Mail, 
  Download, 
  TrendingUp, 
  CheckCircle2 
} from 'lucide-react';

export const NotificationsPage = () => {
  const { notifications } = useApp();
  const [filterChannel, setFilterChannel] = useState('All');

  const filteredLogs = notifications.filter(log => {
    if (filterChannel === 'All') return true;
    if (filterChannel === 'SMS') return log.channel === 'SMS';
    if (filterChannel === 'Email') return log.channel === 'Email';
    if (filterChannel === 'Delivered') return log.status === 'Delivered';
    if (filterChannel === 'Failed') return log.status === 'Failed';
    return true;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/60 dark:border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Notification History
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Track every automatic SMS and email sent by the system.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-semibold px-4 py-2 rounded-xl text-xs hover:bg-slate-50 flex items-center gap-1.5 shadow-xs">
            <Download className="w-3.5 h-3.5" />
            <span>Export History</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 flex-wrap">
        {(['All', 'SMS', 'Email', 'Delivered', 'Failed']).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilterChannel(tab)}
            className={`
              px-4 py-1.5 rounded-full text-xs font-semibold transition-all
              ${filterChannel === tab 
                ? 'bg-indigo-600 text-white shadow-xs' 
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50'}
            `}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Grid Layout: Delivery Stats & Main Log Table */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Left Stat Cards (1 Col) */}
        <div className="xl:col-span-1 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-3">
              <span>Total Notifications</span>
              <TrendingUp className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white mb-1">
              1,248
            </div>
            <p className="text-xs text-emerald-600 font-medium">+12% vs yesterday</p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-3">
              <span>Delivery Rate</span>
              <CheckCircle2 className="w-4 h-4 text-indigo-500" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white mb-3">
              98.2%
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 h-full rounded-full w-[98.2%]"></div>
            </div>
          </div>
        </div>

        {/* Right Log Table (3 Cols) */}
        <div className="xl:col-span-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Recent Logs</h3>
            <span className="text-xs text-slate-500">Showing {filteredLogs.length} logs</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                  <th className="px-6 py-3.5">Student</th>
                  <th className="px-6 py-3.5">Event</th>
                  <th className="px-6 py-3.5">Channel</th>
                  <th className="px-6 py-3.5">Recipient</th>
                  <th className="px-6 py-3.5">Time</th>
                  <th className="px-6 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {filteredLogs.map((log) => {
                  const isFailed = log.status === 'Failed';

                  return (
                    <tr 
                      key={log.id} 
                      className={`
                        transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40
                        ${isFailed ? 'bg-red-50/30 dark:bg-red-950/20' : ''}
                      `}
                    >
                      <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">
                        {log.studentName}
                      </td>

                      <td className="px-6 py-4 text-slate-600 dark:text-slate-400 font-medium">
                        {log.event}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 font-semibold">
                          {log.channel === 'SMS' ? <MessageSquare className="w-3.5 h-3.5 text-indigo-500" /> : <Mail className="w-3.5 h-3.5 text-purple-500" />}
                          <span>{log.channel}</span>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-slate-600 dark:text-slate-400 font-mono text-[11px]">
                        {log.recipient}
                      </td>

                      <td className="px-6 py-4 text-slate-500">
                        {log.time}
                      </td>

                      <td className="px-6 py-4">
                        <StatusBadge status={log.status} size="sm" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
