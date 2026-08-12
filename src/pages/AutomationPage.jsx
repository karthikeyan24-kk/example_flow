import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Workflow, 
  MessageSquare, 
  Mail, 
  Save, 
  FileCode, 
  Check 
} from 'lucide-react';

export const AutomationPage = () => {
  const { automationActive, setAutomationActive } = useApp();

  const [activeCondition, setActiveCondition] = useState('ABSENT');
  const [smsRecipient, setSmsRecipient] = useState('Parent / Guardian');
  const [emailRecipient, setEmailRecipient] = useState('Parent / Guardian');
  const [templateTab, setTemplateTab] = useState('SMS');
  const [smsTemplate, setSmsTemplate] = useState('Attendance Alert: {{student_name}} was marked absent from Class {{class_name}} today. Current attendance: 72%. Please contact the institution if you have any questions.');
  const [emailTemplate, setEmailTemplate] = useState('Dear Parent/Guardian,\n\nYour student {{student_name}} was marked absent today.\nClass: {{class_name}}\nDate: {{date}}\n\nPlease contact the institution if you have any questions.');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveRule = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const insertVariable = (varName) => {
    if (templateTab === 'SMS') {
      setSmsTemplate(prev => prev + ` ${varName}`);
    } else {
      setEmailTemplate(prev => prev + ` ${varName}`);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/60 dark:border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Automation Settings
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Choose what happens automatically when student attendance changes.
          </p>
        </div>

        {/* Global Active Toggle */}
        <div className="flex items-center gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2 rounded-2xl shadow-xs">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Automation Active</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              checked={automationActive}
              onChange={(e) => setAutomationActive(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
          </label>
        </div>
      </div>

      {/* Grid: Rule Builder (Span 2) & Template Editor (Span 1) */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Rule Builder Card */}
        <div className="xl:col-span-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Workflow className="w-5 h-5 text-indigo-600" />
              <span>Rule Builder</span>
            </h2>
            <span className="text-xs text-slate-400 font-medium font-mono">RULE #101</span>
          </div>

          <div className="space-y-6 bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800">
            {/* WHEN Clause */}
            <div className="flex items-center flex-wrap gap-3">
              <span className="px-3 py-1 bg-indigo-600 text-white font-extrabold text-xs rounded-lg uppercase tracking-wider">
                WHEN
              </span>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                Student Attendance IS:
              </span>
              <select 
                value={activeCondition}
                onChange={(e) => setActiveCondition(e.target.value)}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-bold text-xs text-indigo-600 dark:text-indigo-400 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-xs"
              >
                <option value="ABSENT">ABSENT</option>
                <option value="LATE">LATE</option>
                <option value="EXCUSED">EXCUSED</option>
              </select>
            </div>

            {/* THEN Clause */}
            <div className="pl-4 border-l-2 border-indigo-500/30 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 font-extrabold text-xs rounded-lg uppercase tracking-wider">
                  THEN
                </span>
              </div>

              {/* Action 1: Send SMS */}
              <div className="flex items-center justify-between flex-wrap gap-3 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 flex items-center justify-center">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 dark:text-white">Send SMS</span>
                    <p className="text-[11px] text-slate-400">Personalized absence alert SMS</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-slate-500">TO</span>
                  <select 
                    value={smsRecipient}
                    onChange={(e) => setSmsRecipient(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-xs rounded-lg px-2.5 py-1.5 outline-none"
                  >
                    <option value="Parent / Guardian">Parent / Guardian</option>
                    <option value="Student">Student</option>
                    <option value="Class Advisor">Class Advisor</option>
                  </select>
                </div>
              </div>

              {/* AND connector */}
              <div className="text-xs font-bold text-slate-400 pl-3">AND</div>

              {/* Action 2: Send Email */}
              <div className="flex items-center justify-between flex-wrap gap-3 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-950/50 text-purple-600 flex items-center justify-center">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 dark:text-white">Send Email</span>
                    <p className="text-[11px] text-slate-400">Detailed HTML absence email report</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-slate-500">TO</span>
                  <select 
                    value={emailRecipient}
                    onChange={(e) => setEmailRecipient(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-xs rounded-lg px-2.5 py-1.5 outline-none"
                  >
                    <option value="Parent / Guardian">Parent / Guardian</option>
                    <option value="Student">Student</option>
                    <option value="Class Advisor">Class Advisor</option>
                  </select>
                </div>
              </div>

              {/* LOG connector */}
              <div className="flex items-center gap-2 pt-2">
                <span className="px-2 py-0.5 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-[10px] rounded uppercase">
                  LOG
                </span>
                <span className="text-xs text-slate-500 italic">Record output into Notification History</span>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button className="px-5 py-2.5 rounded-xl font-semibold text-xs text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              Cancel
            </button>
            <button 
              onClick={handleSaveRule}
              className="px-6 py-2.5 rounded-xl font-semibold text-xs text-white bg-indigo-600 hover:bg-indigo-500 transition-all shadow-md flex items-center gap-2 active:scale-95"
            >
              {savedSuccess ? <Check className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
              <span>{savedSuccess ? 'Rule Saved!' : 'Save Rule'}</span>
            </button>
          </div>
        </div>

        {/* Template Editor Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <FileCode className="w-5 h-5 text-indigo-600" />
              <span>Template Editor</span>
            </h2>

            {/* SMS / Email Tabs */}
            <div className="flex border-b border-slate-100 dark:border-slate-800 mb-4">
              <button 
                onClick={() => setTemplateTab('SMS')}
                className={`flex-1 pb-2 text-xs font-bold transition-all border-b-2 ${templateTab === 'SMS' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400'}`}
              >
                SMS Template
              </button>
              <button 
                onClick={() => setTemplateTab('Email')}
                className={`flex-1 pb-2 text-xs font-bold transition-all border-b-2 ${templateTab === 'Email' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400'}`}
              >
                Email Template
              </button>
            </div>

            {/* Textarea */}
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-slate-500">Message Body</label>
              <textarea 
                rows={6}
                value={templateTab === 'SMS' ? smsTemplate : emailTemplate}
                onChange={(e) => templateTab === 'SMS' ? setSmsTemplate(e.target.value) : setEmailTemplate(e.target.value)}
                className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            {/* Variables helper */}
            <div className="mt-4 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">Available Variables</span>
              <div className="flex flex-wrap gap-1.5">
                {['{{student_name}}', '{{date}}', '{{start_time}}', '{{class_name}}'].map((v) => (
                  <button 
                    key={v}
                    onClick={() => insertVariable(v)}
                    className="text-[11px] font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded text-indigo-600 dark:text-indigo-400 hover:border-indigo-500 transition-colors"
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
