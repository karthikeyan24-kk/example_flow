import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AppLayout } from './components/AppLayout';
import { LoginPage } from './pages/LoginPage';
import { HomePage } from './pages/HomePage';
import { AttendancePage } from './pages/AttendancePage';
import { StudentDetailPage } from './pages/StudentDetailPage';
import { RequestsPage } from './pages/RequestsPage';
import { LeavePage } from './pages/LeavePage';
import { NotificationsPage } from './pages/NotificationsPage';
import { AutomationPage } from './pages/AutomationPage';

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<LoginPage />} />

          {/* Protected Routes inside App Shell */}
          <Route element={<AppLayout />}>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/attendance" element={<AttendancePage />} />
            <Route path="/students/:studentId" element={<StudentDetailPage />} />
            <Route path="/requests" element={<RequestsPage />} />
            <Route path="/leave" element={<LeavePage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/automation" element={<AutomationPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
