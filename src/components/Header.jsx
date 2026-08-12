import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  MessageSquare, 
  Mail, 
  Bell, 
  Menu, 
  LogOut, 
  User, 
  ChevronDown 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Header = ({ onToggleSidebar }) => {
  const { 
    smsAlertsActive, 
    setSmsAlertsActive, 
    emailAlertsActive, 
    setEmailAlertsActive,
    logout,
    notifications
  } = useApp();

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const navigate = useNavigate();

  const unreadCount = notifications.filter(n => n.status === 'Delivered').length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-[#131B2E] text-white sticky top-0 z-30 shadow-md backdrop-blur-md bg-opacity-95 border-b border-slate-800">
      <div className="flex items-center justify-between px-4 lg:px-8 h-16 max-w-[1600px] mx-auto w-full">
        {/* Left: Mobile Menu Button & Brand / Search */}
        <div className="flex items-center gap-4">
          <button 
            onClick={onToggleSidebar}
            className="lg:hidden p-2 hover:bg-slate-800 rounded-lg text-slate-300 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="font-bold text-xl tracking-tight text-white lg:hidden">
            AttendFlow
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex items-center bg-white/10 rounded-full px-3.5 py-1.5 border border-white/15 focus-within:border-white/40 transition-all w-64 lg:w-72">
            <Search className="w-4 h-4 text-white/60 mr-2 shrink-0" />
            <input 
              type="text" 
              placeholder="Search students..."
              className="bg-transparent text-xs text-white placeholder-white/50 border-none outline-none focus:outline-none w-full"
            />
          </div>
        </div>

        {/* Right Controls: Channels, Notifications, Profile */}
        <div className="flex items-center gap-3 md:gap-5">
          {/* Channel Control Toggles */}
          <div className="flex items-center gap-2 bg-slate-900/80 p-1.5 rounded-xl border border-slate-700/60 shadow-inner">
            {/* SMS Toggle */}
            <button
              onClick={() => setSmsAlertsActive(!smsAlertsActive)}
              title={`SMS Alerts ${smsAlertsActive ? 'Active' : 'Disabled'}`}
              className={`
                flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all
                ${smsAlertsActive 
                  ? 'bg-indigo-600 text-white shadow-xs' 
                  : 'bg-transparent text-slate-400 hover:text-slate-200'}
              `}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">SMS</span>
              <span className={`w-1.5 h-1.5 rounded-full ${smsAlertsActive ? 'bg-emerald-400' : 'bg-slate-500'}`}></span>
            </button>

            {/* Email Toggle */}
            <button
              onClick={() => setEmailAlertsActive(!emailAlertsActive)}
              title={`Email Alerts ${emailAlertsActive ? 'Active' : 'Disabled'}`}
              className={`
                flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all
                ${emailAlertsActive 
                  ? 'bg-indigo-600 text-white shadow-xs' 
                  : 'bg-transparent text-slate-400 hover:text-slate-200'}
              `}
            >
              <Mail className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Email</span>
              <span className={`w-1.5 h-1.5 rounded-full ${emailAlertsActive ? 'bg-emerald-400' : 'bg-slate-500'}`}></span>
            </button>
          </div>

          {/* Notification Bell */}
          <button 
            onClick={() => navigate('/notifications')}
            className="p-2 hover:bg-white/10 rounded-full text-slate-200 transition-colors relative"
            title="Notification History"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-indigo-500 rounded-full ring-2 ring-[#131B2E]"></span>
            )}
          </button>

          {/* User Profile Avatar & Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2.5 p-1 rounded-full hover:bg-white/10 transition-colors outline-none"
            >
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"
                alt="Arun Kumar"
                className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-500/50"
              />
              <span className="hidden lg:inline text-xs font-medium text-slate-200">Arun Kumar</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden lg:inline" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl py-1 z-50 text-slate-800 dark:text-slate-200">
                <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">Arun Kumar</p>
                  <p className="text-[11px] text-slate-500">Mentor / Educator</p>
                </div>
                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    navigate('/students/stu-1');
                  }}
                  className="w-full px-4 py-2 text-xs font-medium text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                >
                  <User className="w-3.5 h-3.5" /> Profile Settings
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-xs font-medium text-left text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 flex items-center gap-2"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
