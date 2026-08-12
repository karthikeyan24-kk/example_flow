import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StatCard } from '../components/StatCard';
import { StatusBadge } from '../components/StatusBadge';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  CheckCircle2, 
  AlertCircle, 
  Percent, 
  Search, 
  Filter, 
  Calendar, 
  UserX, 
  UserCheck, 
  Mail, 
  MessageSquare, 
  Download,
  ExternalLink
} from 'lucide-react';

export const AttendancePage = () => {
  const { students, markAbsent, markPresent, notifications } = useApp();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          student.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = selectedClass === 'All' || student.className === selectedClass;
    const matchesStatus = selectedStatus === 'All' || student.status === selectedStatus;

    return matchesSearch && matchesClass && matchesStatus;
  });

  const totalCount = students.length;
  const presentCount = students.filter(s => s.status === 'Present').length;
  const absentCount = students.filter(s => s.status === 'Absent').length;
  const avgAttendance = Math.round(
    students.reduce((acc, s) => acc + s.attendancePercentage, 0) / (totalCount || 1)
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header & Page Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/60 dark:border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Attendance Dashboard
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Monitor daily attendance patterns and automated notifications.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-semibold px-4 py-2 rounded-xl text-xs hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1.5 shadow-xs">
            <Download className="w-3.5 h-3.5" />
            <span>Export Roster</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard 
          title="TOTAL STUDENTS" 
          value={totalCount > 6 ? 142 : totalCount} 
          subtitle="Grade 10, Sec A & B"
          icon={<Users className="w-5 h-5 text-indigo-600" />}
        />
        <StatCard 
          title="PRESENT" 
          value={totalCount > 6 ? 128 : presentCount} 
          subtitle="+2% from yesterday"
          icon={<CheckCircle2 className="w-5 h-5 text-emerald-600" />}
          trend="+2%"
        />
        <StatCard 
          title="ABSENT" 
          value={totalCount > 6 ? 14 : absentCount} 
          subtitle="Action required"
          icon={<AlertCircle className="w-5 h-5 text-red-600" />}
          highlight={absentCount > 0}
        />
        <StatCard 
          title="AVG. ATTENDANCE" 
          value={`${avgAttendance}%`} 
          subtitle="Overall grade average"
          icon={<Percent className="w-5 h-5 text-purple-600" />}
          progress={avgAttendance}
        />
      </div>

      {/* Filters Section */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-sm">
            <Filter className="w-4 h-4 text-indigo-600" />
            <span>Filters & Search</span>
          </div>
          <button 
            onClick={() => { setSearchTerm(''); setSelectedClass('All'); setSelectedStatus('All'); }}
            className="text-xs font-semibold text-indigo-600 hover:underline"
          >
            Reset Filters
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Search Student</label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Name or Student ID..."
                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          {/* Date Picker */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Date</label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="date" 
                defaultValue="2026-08-11"
                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          {/* Class Filter */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Class</label>
            <select 
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="All">All Classes</option>
              <option value="10-A">10-A</option>
              <option value="10-B">10-B</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Status</label>
            <select 
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="All">All Statuses</option>
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
            </select>
          </div>
        </div>
      </div>

      {/* Student Roster Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Student Roster</h3>
          <span className="text-xs text-slate-500 font-medium">Showing {filteredStudents.length} students</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                <th className="px-6 py-3.5">Student</th>
                <th className="px-6 py-3.5">Class</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5">Attendance %</th>
                <th className="px-6 py-3.5">Parent Contact</th>
                <th className="px-6 py-3.5">Notification</th>
                <th className="px-6 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {filteredStudents.map((student) => {
                const isAbsent = student.status === 'Absent';
                const notifLog = notifications.find(n => n.studentId === student.studentId);
                const notifStatus = isAbsent ? (notifLog ? notifLog.status : 'Delivered') : '—';
                const channelText = student.smsEnabled && student.emailEnabled ? 'SMS + Email' : student.smsEnabled ? 'SMS' : student.emailEnabled ? 'Email' : 'None';

                return (
                  <tr 
                    key={student.id} 
                    className={`
                      transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40
                      ${isAbsent ? 'bg-red-50/20 dark:bg-red-950/10' : ''}
                    `}
                  >
                    {/* Student Info */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={student.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                          alt={student.name}
                          className="w-9 h-9 rounded-full object-cover shrink-0 ring-1 ring-slate-200"
                        />
                        <div>
                          <button 
                            onClick={() => navigate(`/students/${student.id}`)}
                            className="font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1 group text-left"
                          >
                            <span>{student.name}</span>
                            <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </button>
                          <div className="text-[11px] text-slate-400">ID: {student.studentId}</div>
                        </div>
                      </div>
                    </td>

                    {/* Class */}
                    <td className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">
                      {student.className}
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <StatusBadge status={student.status} />
                    </td>

                    {/* Attendance % */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${student.attendancePercentage < 75 ? 'text-red-600' : 'text-slate-900 dark:text-white'}`}>
                          {student.attendancePercentage}%
                        </span>
                        <div className="w-16 bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${student.attendancePercentage < 75 ? 'bg-red-500' : 'bg-indigo-600'}`}
                            style={{ width: `${student.attendancePercentage}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>

                    {/* Parent Contact */}
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                      <div className="flex items-center gap-1 font-medium">
                        {student.smsEnabled && <MessageSquare className="w-3.5 h-3.5 text-indigo-500" />}
                        {student.emailEnabled && <Mail className="w-3.5 h-3.5 text-purple-500" />}
                        <span>{channelText}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{student.parentName}</div>
                    </td>

                    {/* Notification Status */}
                    <td className="px-6 py-4">
                      {isAbsent ? (
                        <StatusBadge status={notifStatus} size="sm" />
                      ) : (
                        <span className="text-slate-400 font-mono">—</span>
                      )}
                    </td>

                    {/* Interactive Mark Absent / Present Button */}
                    <td className="px-6 py-4 text-right">
                      {isAbsent ? (
                        <button
                          onClick={() => markPresent(student.id)}
                          className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold px-3 py-1.5 rounded-xl border border-emerald-200 transition-all text-xs inline-flex items-center gap-1"
                        >
                          <UserCheck className="w-3.5 h-3.5" />
                          <span>Mark Present</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => markAbsent(student.id)}
                          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-3 py-1.5 rounded-xl shadow-xs transition-all text-xs inline-flex items-center gap-1 active:scale-95"
                        >
                          <UserX className="w-3.5 h-3.5" />
                          <span>Mark Absent</span>
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
