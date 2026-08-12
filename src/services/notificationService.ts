import type { Student, NotificationLog } from '../types';

export const sendSMS = async (student: Student, customMessage?: string): Promise<NotificationLog> => {
  const message = customMessage || 
    `Attendance Alert: ${student.name} was marked absent from Class ${student.className} today from ${student.absentFrom || '09:00 AM'} to ${student.absentTo || '04:00 PM'}.\n` +
    `Current attendance: ${student.attendancePercentage}%.\n` +
    `Please contact the institution if you have any questions.\n— ABC School`;

  const now = new Date();
  const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return {
    id: `notif-sms-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
    studentId: student.studentId,
    studentName: student.name,
    event: 'Absent',
    channel: 'SMS',
    recipient: student.parentPhone,
    time: timeString,
    status: 'Delivered',
    message
  };
};

export const sendEmail = async (student: Student, customSubject?: string, customBody?: string): Promise<NotificationLog> => {
  const body = customBody || 
    `Dear Parent/Guardian,\n\n` +
    `Your student ${student.name} was marked absent today.\n\n` +
    `Class: ${student.className}\n` +
    `Date: August 11, 2026\n` +
    `Absent Time: ${student.absentFrom || '9:00 AM'} – ${student.absentTo || '4:00 PM'}\n` +
    `Current Attendance: ${student.attendancePercentage}%\n\n` +
    `Please contact the institution if you have any questions.\n\n` +
    `Regards,\nABC School`;

  const now = new Date();
  const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return {
    id: `notif-email-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
    studentId: student.studentId,
    studentName: student.name,
    event: customSubject ? `Absent (${customSubject})` : 'Absent',
    channel: 'Email',
    recipient: student.parentEmail,
    time: timeString,
    status: 'Delivered',
    message: body
  };
};

export interface AbsenceWorkflowStep {
  step: 'recording' | 'checking_rules' | 'sending_sms' | 'sending_email' | 'complete';
  message: string;
  status: 'pending' | 'active' | 'done' | 'skipped';
}

export const triggerAbsenceNotification = async (
  student: Student,
  globalSmsActive: boolean,
  globalEmailActive: boolean
): Promise<{ logs: NotificationLog[]; smsTriggered: boolean; emailTriggered: boolean }> => {
  const logs: NotificationLog[] = [];
  let smsTriggered = false;
  let emailTriggered = false;

  // Check student and global preferences
  const shouldSendSMS = globalSmsActive && student.smsEnabled;
  const shouldSendEmail = globalEmailActive && student.emailEnabled;

  if (shouldSendSMS) {
    const smsLog = await sendSMS(student);
    logs.push(smsLog);
    smsTriggered = true;
  }

  if (shouldSendEmail) {
    const emailLog = await sendEmail(student);
    logs.push(emailLog);
    emailTriggered = true;
  }

  return { logs, smsTriggered, emailTriggered };
};
