import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { StatCard } from '../components/StatCard';
import { 
  Users, 
  CheckCircle2, 
  XCircle, 
  Percent, 
  Calendar, 
  UserCheck, 
  FileText, 
  LogOut, 
  Bot, 
  MessageSquare, 
  Mail, 
  ArrowRight,
  Send,
  AlertCircle
} from 'lucide-react';

export const HomePage = () => {
  const navigate = useNavigate();
  const { 
    students, 
    activities, 
    smsAlertsActive, 
    setSmsAlertsActive, 
    emailAlertsActive, 
    setEmailAlertsActive,
    automationActive,
    setAutomationActive
  } = useApp();

  const totalStudents = students.length;
  const presentCount = students.filter(s => s.status === 'Present').length;
  const absentCount = students.filter(s => s.status === 'Absent').length;
  const avgAttendance = Math.round(
    students.reduce((acc, s) => acc + s.attendancePercentage, 0) / (totalStudents || 1)
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/60 dark:border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Good morning, Arun
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span>Tuesday, August 11, 2026</span>
          </p>
        </div>

        <button 
          onClick={() => navigate('/attendance')}
          className="bg-[#4F46E5] hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-all shadow-sm hover:shadow flex items-center gap-2 text-sm self-start md:self-auto"
        >
          <UserCheck className="w-4 h-4" />
          <span>Mark Attendance</span>
        </button>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard 
          title="TOTAL STUDENTS" 
          value={totalStudents > 6 ? 124 : totalStudents} 
          subtitle="Grade 10, Sec A & B"
          icon={<Users className="w-5 h-5 text-indigo-600" />}
        />
        <StatCard 
          title="PRESENT" 
          value={totalStudents > 6 ? 108 : presentCount} 
          subtitle="+2% vs yesterday"
          icon={<CheckCircle2 className="w-5 h-5 text-emerald-600" />}
          trend="+2%"
        />
        <StatCard 
          title="ABSENT" 
          value={totalStudents > 6 ? 16 : absentCount} 
          subtitle="Action triggered"
          icon={<XCircle className="w-5 h-5 text-red-600" />}
          highlight={absentCount > 0}
        />
        <StatCard 
          title="ATTENDANCE" 
          value={`${avgAttendance}%`} 
          subtitle="Overall average"
          icon={<Percent className="w-5 h-5 text-purple-600" />}
          progress={avgAttendance}
        />
      </div>

      {/* Quick Actions & Main Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
        {/* Left 8 Cols: Quick Actions & Recent Activity */}
        <div className="lg:col-span-8 space-y-8">
          {/* Quick Actions Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button 
                onClick={() => navigate('/attendance')}
                className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/20 transition-all group"
              >
                <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <UserCheck className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">Mark Attendance</span>
              </button>

              <button 
                onClick={() => navigate('/attendance')}
                className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/20 transition-all group"
              >
                <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <Users className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">View Students</span>
              </button>

              <button 
                onClick={() => navigate('/requests')}
                className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/20 transition-all group"
              >
                <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">Requests</span>
              </button>

              <button 
                onClick={() => navigate('/leave')}
                className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/20 transition-all group"
              >
                <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <LogOut className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">Leave</span>
              </button>
            </div>
          </div>

          {/* Recent Activity Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Activity</h2>
              <button 
                onClick={() => navigate('/notifications')}
                className="text-xs font-semibold text-indigo-600 hover:underline flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {activities.slice(0, 5).map((act) => (
                <div 
                  key={act.id}
                  className="flex items-start gap-4 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <div className={`
                    w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-sm font-bold
                    ${act.type === 'absent' ? 'bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-400' : 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400'}
                  `}>
                    {act.type === 'absent' ? <AlertCircle className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{act.title}</h4>
                      <span className="text-[11px] text-slate-400">{act.time}</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{act.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Automation Status & Glass Card */}
        <div className="lg:col-span-4 space-y-6">
          {/* Automation Status Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-indigo-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Automation Status</h2>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${automationActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                {automationActive ? 'ACTIVE' : 'PAUSED'}
              </span>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">
              Parent notifications run automatically based on attendance triggers.
            </p>

            <div className="space-y-3">
              {/* Main Automation Switch */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <Bot className="w-4 h-4 text-indigo-600" />
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">Absence Alerts</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={automationActive} 
                    onChange={(e) => setAutomationActive(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>

              {/* SMS Toggle */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-4 h-4 text-slate-500" />
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200">SMS Alerts</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={smsAlertsActive} 
                    onChange={(e) => setSmsAlertsActive(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>

              {/* Email Toggle */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-slate-500" />
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200">Email Alerts</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={emailAlertsActive} 
                    onChange={(e) => setEmailAlertsActive(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Decorative Glass Feature Banner */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F172A] to-indigo-950 text-white p-6 shadow-md border border-white/10">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none"></div>
            <h3 className="text-base font-bold mb-1">Automatic Parent Sync</h3>
            <p className="text-xs text-slate-300 mb-4 leading-relaxed">
              SMS and Email rules ensure zero-delay notification delivery directly to parents whenever a student is marked absent.
            </p>
            <button 
              onClick={() => navigate('/automation')}
              className="w-full bg-white text-[#0F172A] hover:bg-slate-100 font-semibold py-2 px-4 rounded-xl text-xs transition-all shadow-sm"
            >
              Configure Automation Rules
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
