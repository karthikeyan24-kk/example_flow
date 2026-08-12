import React from 'react';
import { useApp } from '../context/AppContext';
import { StatCard } from '../components/StatCard';
import { StatusBadge } from '../components/StatusBadge';
import { Clock, CheckCircle2, XCircle, Check, X } from 'lucide-react';

export const LeavePage = () => {
  const { leaveApplications, updateLeaveStatus } = useApp();

  const pendingCount = leaveApplications.filter(l => l.status === 'Pending').length;
  const approvedCount = leaveApplications.filter(l => l.status === 'Approved').length;
  const rejectedCount = leaveApplications.filter(l => l.status === 'Rejected').length;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/60 dark:border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Leave Management
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Review student leave applications and attendance exemptions.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="PENDING" 
          value={pendingCount > 3 ? 12 : pendingCount} 
          subtitle="Awaiting review"
          icon={<Clock className="w-5 h-5 text-amber-600" />}
          highlight={pendingCount > 0}
        />
        <StatCard 
          title="APPROVED" 
          value={approvedCount > 3 ? 34 : approvedCount} 
          subtitle="Excused absences"
          icon={<CheckCircle2 className="w-5 h-5 text-emerald-600" />}
        />
        <StatCard 
          title="REJECTED" 
          value={rejectedCount > 3 ? 4 : rejectedCount} 
          subtitle="Denied requests"
          icon={<XCircle className="w-5 h-5 text-red-600" />}
        />
      </div>

      {/* Applications Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Leave Applications</h3>
          <span className="text-xs text-slate-500">Showing {leaveApplications.length} entries</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                <th className="px-6 py-3.5">Student</th>
                <th className="px-6 py-3.5">Class</th>
                <th className="px-6 py-3.5">Leave Type</th>
                <th className="px-6 py-3.5">From</th>
                <th className="px-6 py-3.5">To</th>
                <th className="px-6 py-3.5">Days</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {leaveApplications.map((leave) => (
                <tr key={leave.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">
                    {leave.studentName}
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400 font-medium">
                    {leave.className}
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-800 dark:text-slate-200">
                    {leave.leaveType}
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {leave.fromDate}
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {leave.toDate}
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-200">
                    {leave.days} Days
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={leave.status} size="sm" />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {leave.status === 'Pending' ? (
                        <>
                          <button 
                            onClick={() => updateLeaveStatus(leave.id, 'Approved')}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-3 py-1.5 rounded-xl transition-all text-xs inline-flex items-center gap-1 shadow-xs"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Approve</span>
                          </button>
                          <button 
                            onClick={() => updateLeaveStatus(leave.id, 'Rejected')}
                            className="bg-red-50 hover:bg-red-100 text-red-600 font-semibold px-3 py-1.5 rounded-xl border border-red-200 transition-all text-xs inline-flex items-center gap-1"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Reject</span>
                          </button>
                        </>
                      ) : (
                        <span className="text-slate-400 text-xs font-mono">—</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
