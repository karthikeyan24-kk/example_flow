export type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'Excused';

export type NotificationChannel = 'SMS' | 'Email' | 'SMS + Email' | 'None';

export type NotificationStatus = 'Delivered' | 'Pending' | 'Failed' | 'Skipped';

export interface Student {
  id: string;
  studentId: string;
  name: string;
  className: string;
  section: string;
  attendancePercentage: number;
  status: AttendanceStatus;
  presentDays: number;
  absentDays: number;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  smsEnabled: boolean;
  emailEnabled: boolean;
  absentFrom?: string;
  absentTo?: string;
  duration?: string;
  subject?: string;
  period?: number;
  avatarUrl?: string;
}

export interface NotificationLog {
  id: string;
  studentId: string;
  studentName: string;
  event: string;
  channel: 'SMS' | 'Email';
  recipient: string;
  time: string;
  status: NotificationStatus;
  message?: string;
  failureReason?: string;
}

export type RequestType = 'Leave Request' | 'Attendance Correction' | 'Permission Request' | 'Other';
export type RequestStatus = 'Pending' | 'Approved' | 'Rejected';

export interface StudentRequest {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  type: RequestType;
  date: string;
  reason: string;
  status: RequestStatus;
}

export type LeaveType = 'Medical Leave' | 'Casual Leave' | 'Personal Leave' | 'Duty Leave';

export interface LeaveApplication {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  leaveType: LeaveType;
  fromDate: string;
  toDate: string;
  days: number;
  status: RequestStatus;
}

export interface AutomationRule {
  id: string;
  name: string;
  triggerEvent: string;
  triggerCondition: AttendanceStatus;
  sendSMS: boolean;
  smsRecipient: string;
  sendEmail: boolean;
  emailRecipient: string;
  active: boolean;
  smsTemplate: string;
  emailTemplate: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'absent' | 'notification' | 'present' | 'system';
}
