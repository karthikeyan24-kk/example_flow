import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Home, 
  Users, 
  CalendarCheck, 
  FileCheck, 
  LogOut, 
  Bell, 
  Bot, 
  Settings, 
  HelpCircle, 
  Plus, 
  Droplet
} from 'lucide-react';

export const Sidebar = ({ isOpen = false, onClose }) => {
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/home', icon: Home },
    { label: 'Students', path: '/attendance', icon: Users },
    { label: 'Attendance', path: '/attendance', icon: CalendarCheck },
    { label: 'Requests', path: '/requests', icon: FileCheck },
    { label: 'Leave', path: '/leave', icon: LogOut },
    { label: 'Notifications', path: '/notifications', icon: Bell },
    { label: 'Automation', path: '/automation', icon: Bot },
  ];

  return (
    <aside className={`
      bg-[#FCF8FA] dark:bg-[#1B1B1D] border-r border-[#C6C6CD]/30 
      h-screen w-64 flex flex-col p-4 shrink-0 shadow-sm sticky top-0 z-40
      ${isOpen ? 'block' : 'hidden lg:flex'}
    `}>
      {/* Header / Logo */}
      <div className="flex items-center gap-3 px-3 py-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-[#0F172A] text-white flex items-center justify-center shrink-0 shadow-sm">
          <Droplet className="w-5 h-5 fill-current text-indigo-400" />
        </div>
        <div>
          <h1 className="font-bold text-lg text-[#1B1B1D] dark:text-white tracking-tight">AttendFlow</h1>
          <p className="text-[11px] text-[#45464D] dark:text-slate-400 font-medium">Attendance & Comms</p>
        </div>
      </div>

      {/* CTA Button */}
      <NavLink
        to="/attendance"
        onClick={onClose}
        className="bg-[#0F172A] hover:bg-[#1E293B] text-white rounded-xl py-2.5 px-4 my-3 font-medium text-sm transition-all flex items-center justify-center gap-2 shadow-sm active:scale-[0.98]"
      >
        <Plus className="w-4 h-4" />
        <span>New Attendance</span>
      </NavLink>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto space-y-1 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <NavLink
              key={item.label}
              to={item.path}
              onClick={onClose}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all
                ${isActive 
                  ? 'bg-[#DEE2EF] text-[#131B2E] font-semibold dark:bg-slate-800 dark:text-white shadow-xs' 
                  : 'text-[#45464D] hover:bg-[#F0EDEF] hover:text-[#1B1B1D] dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-white'}
              `}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-[#4F46E5]' : 'text-slate-500'}`} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer Navigation */}
      <div className="mt-auto border-t border-[#C6C6CD]/30 pt-3 space-y-1">
        <NavLink
          to="/automation"
          onClick={onClose}
          className="flex items-center gap-3 px-3 py-2 text-[#45464D] hover:bg-[#F0EDEF] rounded-xl font-medium text-sm transition-all dark:text-slate-400"
        >
          <Settings className="w-4 h-4 text-slate-500" />
          <span>Settings</span>
        </NavLink>
        <a
          href="#"
          className="flex items-center gap-3 px-3 py-2 text-[#45464D] hover:bg-[#F0EDEF] rounded-xl font-medium text-sm transition-all dark:text-slate-400"
        >
          <HelpCircle className="w-4 h-4 text-slate-500" />
          <span>Help & Support</span>
        </a>
      </div>
    </aside>
  );
};
