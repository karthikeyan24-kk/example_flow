import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertCircle, Loader2, Send, Mail, MessageSquare, X } from 'lucide-react';

export const AbsenceNotificationModal = () => {
  const { simulationState, closeSimulation, smsAlertsActive, emailAlertsActive } = useApp();

  if (!simulationState.isOpen || !simulationState.student) return null;

  const { student, step, smsStatus, emailStatus } = simulationState;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl max-w-md w-full p-6 relative overflow-hidden">
        {/* Header decoration */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-500 via-indigo-500 to-emerald-500"></div>

        <button 
          onClick={closeSimulation}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold shrink-0">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Absence Recorded</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Automated Parent Communication System</p>
          </div>
        </div>

        {/* Student card info */}
        <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3 mb-5 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div>
            <div className="font-semibold text-slate-900 dark:text-white">{student.name}</div>
            <div className="text-xs text-slate-500">ID: {student.studentId} • Class {student.className}</div>
          </div>
          <span className="px-2.5 py-1 bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300 rounded-full text-xs font-semibold">
            ABSENT
          </span>
        </div>

        {/* Steps Timeline */}
        <div className="space-y-3.5 mb-6">
          {/* Step 1: Absence Recorded */}
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
              Absence status recorded in database
            </div>
          </div>

          {/* Step 2: Automation Triggered */}
          <div className="flex items-center gap-3">
            {step === 'recording' ? (
              <div className="w-7 h-7 rounded-full bg-indigo-50 text-indigo-500 flex items-center justify-center text-xs font-bold shrink-0 animate-spin">
                <Loader2 className="w-4 h-4" />
              </div>
            ) : (
              <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            )}
            <div className={`text-sm font-medium ${step === 'recording' ? 'text-slate-400' : 'text-slate-800 dark:text-slate-200'}`}>
              Automation rule checked
            </div>
          </div>

          {/* Step 3: SMS Notification */}
          <div className="flex items-center gap-3">
            {smsStatus === 'pending' ? (
              <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-xs font-bold shrink-0">
                <MessageSquare className="w-3.5 h-3.5" />
              </div>
            ) : smsStatus === 'sent' ? (
              <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            ) : (
              <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-xs font-bold shrink-0">
                <span className="text-[10px] uppercase font-bold">OFF</span>
              </div>
            )}
            <div className="flex-1 flex justify-between items-center text-sm">
              <span className={`font-medium ${smsStatus === 'sent' ? 'text-slate-800 dark:text-slate-200' : 'text-slate-400'}`}>
                SMS to {student.parentPhone}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {smsStatus === 'sent' ? 'Sent' : !smsAlertsActive ? 'Global SMS OFF' : !student.smsEnabled ? 'Student SMS OFF' : 'Pending'}
              </span>
            </div>
          </div>

          {/* Step 4: Email Notification */}
          <div className="flex items-center gap-3">
            {emailStatus === 'pending' ? (
              <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-xs font-bold shrink-0">
                <Mail className="w-3.5 h-3.5" />
              </div>
            ) : emailStatus === 'sent' ? (
              <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            ) : (
              <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-xs font-bold shrink-0">
                <span className="text-[10px] uppercase font-bold">OFF</span>
              </div>
            )}
            <div className="flex-1 flex justify-between items-center text-sm">
              <span className={`font-medium ${emailStatus === 'sent' ? 'text-slate-800 dark:text-slate-200' : 'text-slate-400'}`}>
                Email to {student.parentEmail}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {emailStatus === 'sent' ? 'Sent' : !emailAlertsActive ? 'Global Email OFF' : !student.emailEnabled ? 'Student Email OFF' : 'Pending'}
              </span>
            </div>
          </div>
        </div>

        {/* Completion Action */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
          <button
            onClick={closeSimulation}
            disabled={step !== 'complete'}
            className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white font-medium py-2.5 px-4 rounded-xl text-sm transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {step === 'complete' ? (
              <>
                <Send className="w-4 h-4" /> Done & Logged
              </>
            ) : (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Processing Automation...
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
