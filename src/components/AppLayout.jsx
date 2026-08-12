import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { AbsenceNotificationModal } from './AbsenceNotificationModal';
import { Navigate, Outlet } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const AppLayout = () => {
  const { isAuthenticated } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-[#FCF8FA] dark:bg-[#121214] text-[#1B1B1D] dark:text-slate-100 flex flex-col font-sans">
      {/* Top Header */}
      <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Backdrop overlay for mobile drawer */}
        {sidebarOpen && (
          <div 
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-30 bg-slate-900/50 backdrop-blur-xs lg:hidden"
          ></div>
        )}

        {/* Main Stage Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 max-w-[1600px] mx-auto w-full">
          <Outlet />
        </main>
      </div>

      {/* Global Interactive Absence Simulation Modal */}
      <AbsenceNotificationModal />
    </div>
  );
};
