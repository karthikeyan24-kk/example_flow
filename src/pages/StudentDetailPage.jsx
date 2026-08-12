import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Phone, 
  Mail, 
  MessageSquare, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  ArrowLeft,
  Edit,
  Send,
  Users
} from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';

export const StudentDetailPage = () => {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const { students, toggleStudentSms, toggleStudentEmail, markAbsent, markPresent } = useApp();

  // Find student by id or studentId
  const student = students.find(s => s.id === studentId || s.studentId === studentId) || students[0];

  if (!student) {
    return <div className="p-8 text-slate-500">Student not found</div>;
  }

  const isAbsent = student.status === 'Absent';

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Back button & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/60 dark:border-slate-800 pb-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/attendance')}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-500 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4">
            <img 
              src={student.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'} 
              alt={student.name}
              className="w-16 h-16 rounded-full object-cover ring-2 ring-indigo-500/30 shrink-0"
            />
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {student.name}
                </h1>
                <StatusBadge status={student.status} />
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                <span>ID: {student.studentId}</span>
                <span>•</span>
                <span>Class {student.className}</span>
                <span>•</span>
                <span>Section {student.section}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isAbsent ? (
            <button 
              onClick={() => markPresent(student.id)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-xl text-xs transition-all shadow-xs flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Mark Present</span>
            </button>
          ) : (
            <button 
              onClick={() => markAbsent(student.id)}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-xl text-xs transition-all shadow-xs flex items-center gap-1.5"
            >
              <AlertCircle className="w-4 h-4" />
              <span>Mark Absent</span>
            </button>
          )}

          <button className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-semibold px-4 py-2 rounded-xl text-xs hover:bg-slate-50 flex items-center gap-1.5 shadow-xs">
            <Edit className="w-3.5 h-3.5" />
            <span>Edit Profile</span>
          </button>
        </div>
      </div>

      {/* Main Grid Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Attendance Overview Card (Col 2) */}
        <div className="md:col-span-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">Attendance Overview</h3>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${student.attendancePercentage < 75 ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
                {student.attendancePercentage < 75 ? 'Needs Attention' : 'Good Standing'}
              </span>
            </div>

            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-white">{student.attendancePercentage}%</span>
              <span className="text-xs text-slate-500">overall attendance rate</span>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden mb-6">
              <div 
                className="bg-gradient-to-r from-indigo-600 to-purple-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${student.attendancePercentage}%` }}
              ></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
              <p className="text-xs text-slate-500 mb-1">Present Days</p>
              <p className="text-2xl font-bold text-emerald-600">{student.presentDays}</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
              <p className="text-xs text-slate-500 mb-1">Absent Days</p>
              <p className="text-2xl font-bold text-red-600">{student.absentDays}</p>
            </div>
          </div>
        </div>

        {/* Parent / Guardian Info Card (Col 1) */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base mb-4 flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-600" />
              <span>Guardian Info</span>
            </h3>

            <div className="space-y-4 text-xs">
              <div>
                <p className="text-slate-400 font-medium">Parent / Guardian</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">{student.parentName}</p>
              </div>

              <div>
                <p className="text-slate-400 font-medium">Phone</p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200 mt-0.5 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-indigo-500" />
                  {student.parentPhone}
                </p>
              </div>

              <div>
                <p className="text-slate-400 font-medium">Email</p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200 mt-0.5 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-purple-500" />
                  {student.parentEmail}
                </p>
              </div>
            </div>
          </div>

          {/* Toggle Preferences */}
          <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Notification Preferences</p>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 dark:text-slate-400">SMS Alerts</span>
              <button 
                onClick={() => toggleStudentSms(student.id)}
                className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-colors ${student.smsEnabled ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-400'}`}
              >
                {student.smsEnabled ? 'ON' : 'OFF'}
              </button>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 dark:text-slate-400">Email Alerts</span>
              <button 
                onClick={() => toggleStudentEmail(student.id)}
                className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-colors ${student.emailEnabled ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-400'}`}
              >
                {student.emailEnabled ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Absence Period Details */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <h3 className="font-bold text-slate-900 dark:text-white text-base mb-4 flex items-center gap-2">
          <Clock className="w-4 h-4 text-indigo-600" />
          <span>Absence Period & Class Schedule</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800 text-xs">
          <div>
            <p className="text-slate-400 font-medium">Absent From</p>
            <p className="font-bold text-slate-900 dark:text-white text-sm mt-1">{student.absentFrom || '09:00 AM'}</p>
          </div>
          <div>
            <p className="text-slate-400 font-medium">Absent To</p>
            <p className="font-bold text-slate-900 dark:text-white text-sm mt-1">{student.absentTo || '04:00 PM'}</p>
          </div>
          <div>
            <p className="text-slate-400 font-medium">Duration</p>
            <p className="font-bold text-slate-900 dark:text-white text-sm mt-1">{student.duration || '7 hours'}</p>
          </div>
          <div>
            <p className="text-slate-400 font-medium">Subject / Period</p>
            <p className="font-bold text-slate-900 dark:text-white text-sm mt-1">{student.subject || 'Mathematics'} (Period {student.period || 2})</p>
          </div>
        </div>
      </div>

      {/* Automatic SMS & Email Previews */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
            <Send className="w-4 h-4 text-indigo-600" />
            <span>Automated Notification Previews</span>
          </h3>
          <span className="text-xs text-slate-400">Triggered automatically upon absence</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Automatic SMS */}
          <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-4 border border-slate-200/60 dark:border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-indigo-600" />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">SMS Notification</span>
              </div>
              <StatusBadge status="Delivered" size="sm" />
            </div>

            <div className="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 leading-relaxed shadow-xs">
              "Attendance Alert: {student.name} was marked absent from Class {student.className} today from {student.absentFrom || '9:00 AM'} to {student.absentTo || '4:00 PM'}. Current attendance: {student.attendancePercentage}%. Please contact the institution if you have any questions. — ABC School"
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 mt-3">
              <span>Triggered automatically</span>
              <span>09:42 AM</span>
            </div>
          </div>

          {/* Automatic Email */}
          <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-4 border border-slate-200/60 dark:border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-purple-600" />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Email Notification</span>
              </div>
              <StatusBadge status="Delivered" size="sm" />
            </div>

            <div className="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 leading-relaxed shadow-xs">
              <p className="font-bold border-b border-slate-100 dark:border-slate-800 pb-2 mb-2">
                Subject: Attendance Alert — {student.name}
              </p>
              <p className="text-slate-600 dark:text-slate-400 mb-2">Dear Parent/Guardian,</p>
              <p className="mb-2">Your student {student.name} was marked absent today.</p>
              <div className="bg-slate-50 dark:bg-slate-800 p-2 rounded-lg text-[11px] text-slate-600 dark:text-slate-400 space-y-0.5 my-2">
                <p><strong>Class:</strong> {student.className}</p>
                <p><strong>Date:</strong> August 11, 2026</p>
                <p><strong>Absent Time:</strong> {student.absentFrom || '9:00 AM'} – {student.absentTo || '4:00 PM'}</p>
                <p><strong>Current Attendance:</strong> {student.attendancePercentage}%</p>
              </div>
              <p className="text-slate-500 text-[11px] mt-2">Regards,<br />ABC School</p>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 mt-3">
              <span>Triggered automatically</span>
              <span>09:42 AM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
