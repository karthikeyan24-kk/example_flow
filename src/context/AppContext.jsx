import React, { createContext, useContext, useState } from 'react';
import { 
  INITIAL_STUDENTS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_REQUESTS, 
  INITIAL_LEAVE, 
  INITIAL_ACTIVITIES 
} from '../data/mockData';
import { triggerAbsenceNotification } from '../services/notificationService';

const AppContext = createContext(undefined);

export const AppProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('attendflow_authenticated') === 'true';
  });

  const [smsAlertsActive, setSmsAlertsActive] = useState(true);
  const [emailAlertsActive, setEmailAlertsActive] = useState(true);
  const [automationActive, setAutomationActive] = useState(true);

  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [leaveApplications, setLeaveApplications] = useState(INITIAL_LEAVE);
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);

  const [simulationState, setSimulationState] = useState({
    isOpen: false,
    student: null,
    step: 'recording',
    logsCreated: [],
    smsStatus: 'pending',
    emailStatus: 'pending'
  });

  const login = (_email) => {
    localStorage.setItem('attendflow_authenticated', 'true');
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('attendflow_authenticated');
    setIsAuthenticated(false);
  };

  const closeSimulation = () => {
    setSimulationState(prev => ({ ...prev, isOpen: false }));
  };

  const markAbsent = async (studentId) => {
    const student = students.find(s => s.id === studentId || s.studentId === studentId);
    if (!student) return;

    // 1. Update Student status to Absent
    const updatedStudent = {
      ...student,
      status: 'Absent',
      absentDays: student.absentDays + 1,
      attendancePercentage: Math.max(0, Math.round(((student.presentDays) / (student.presentDays + student.absentDays + 1)) * 100))
    };

    setStudents(prev => prev.map(s => s.id === student.id ? updatedStudent : s));

    // 2. Launch interactive simulation modal
    setSimulationState({
      isOpen: true,
      student: updatedStudent,
      step: 'recording',
      logsCreated: [],
      smsStatus: 'pending',
      emailStatus: 'pending'
    });

    if (!automationActive) {
      setSimulationState(prev => ({
        ...prev,
        step: 'complete',
        smsStatus: 'skipped',
        emailStatus: 'skipped'
      }));
      return;
    }

    // Delay 1: Recording absence
    await new Promise(r => setTimeout(r, 600));
    setSimulationState(prev => ({ ...prev, step: 'checking_rules' }));

    // Delay 2: Checking rules & sending notifications
    await new Promise(r => setTimeout(r, 700));

    const { logs, smsTriggered, emailTriggered } = await triggerAbsenceNotification(
      updatedStudent,
      smsAlertsActive,
      emailAlertsActive
    );

    if (smsTriggered) {
      setSimulationState(prev => ({ ...prev, step: 'sending_sms', smsStatus: 'sent' }));
      await new Promise(r => setTimeout(r, 600));
    } else {
      setSimulationState(prev => ({ ...prev, smsStatus: 'skipped' }));
    }

    if (emailTriggered) {
      setSimulationState(prev => ({ ...prev, step: 'sending_email', emailStatus: 'sent' }));
      await new Promise(r => setTimeout(r, 600));
    } else {
      setSimulationState(prev => ({ ...prev, emailStatus: 'skipped' }));
    }

    // Append created logs to notifications state
    if (logs.length > 0) {
      setNotifications(prev => [...logs, ...prev]);
    }

    // Add activity log
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const channelText = smsTriggered && emailTriggered ? 'SMS & Email' : smsTriggered ? 'SMS' : emailTriggered ? 'Email' : 'No alerts';

    const newActivity = {
      id: `act-${Date.now()}`,
      title: `${updatedStudent.name} was marked absent`,
      description: `${channelText} notification automatically triggered`,
      time: timeString,
      type: 'absent'
    };

    setActivities(prev => [newActivity, ...prev]);

    setSimulationState(prev => ({
      ...prev,
      step: 'complete',
      logsCreated: logs
    }));
  };

  const markPresent = (studentId) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId || s.studentId === studentId) {
        return {
          ...s,
          status: 'Present'
        };
      }
      return s;
    }));
  };

  const toggleStudentSms = (studentId) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId || s.studentId === studentId) {
        return { ...s, smsEnabled: !s.smsEnabled };
      }
      return s;
    }));
  };

  const toggleStudentEmail = (studentId) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId || s.studentId === studentId) {
        return { ...s, emailEnabled: !s.emailEnabled };
      }
      return s;
    }));
  };

  const updateRequestStatus = (requestId, status) => {
    setRequests(prev => prev.map(r => r.id === requestId ? { ...r, status } : r));
  };

  const updateLeaveStatus = (leaveId, status) => {
    setLeaveApplications(prev => prev.map(l => l.id === leaveId ? { ...l, status } : l));
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
        smsAlertsActive,
        setSmsAlertsActive,
        emailAlertsActive,
        setEmailAlertsActive,
        automationActive,
        setAutomationActive,
        students,
        notifications,
        requests,
        leaveApplications,
        activities,
        markAbsent,
        markPresent,
        toggleStudentSms,
        toggleStudentEmail,
        updateRequestStatus,
        updateLeaveStatus,
        simulationState,
        closeSimulation
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
