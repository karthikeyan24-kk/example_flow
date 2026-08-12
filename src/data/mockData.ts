import type { Student, NotificationLog, StudentRequest, LeaveApplication, ActivityItem } from '../types';

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'stu-1',
    studentId: 'STU-10245',
    name: 'Arun Kumar',
    className: '10-A',
    section: 'A',
    attendancePercentage: 72,
    status: 'Present',
    presentDays: 72,
    absentDays: 28,
    parentName: 'Raj Kumar',
    parentPhone: '+91 98765 43210',
    parentEmail: 'raj@example.com',
    smsEnabled: true,
    emailEnabled: true,
    absentFrom: '09:00 AM',
    absentTo: '04:00 PM',
    duration: '7 hours',
    subject: 'Mathematics',
    period: 2,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'stu-2',
    studentId: 'STU-10246',
    name: 'Priya Sharma',
    className: '10-A',
    section: 'A',
    attendancePercentage: 94,
    status: 'Present',
    presentDays: 94,
    absentDays: 6,
    parentName: 'Suresh Sharma',
    parentPhone: '+91 98765 12345',
    parentEmail: 'suresh.sharma@example.com',
    smsEnabled: true,
    emailEnabled: true,
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'stu-3',
    studentId: 'STU-10247',
    name: 'Rahul Menon',
    className: '10-B',
    section: 'B',
    attendancePercentage: 68,
    status: 'Absent',
    presentDays: 68,
    absentDays: 32,
    parentName: 'Vijay Menon',
    parentPhone: '+91 98764 99887',
    parentEmail: 'vijay.menon@example.com',
    smsEnabled: true,
    emailEnabled: true,
    absentFrom: '09:00 AM',
    absentTo: '04:00 PM',
    duration: '7 hours',
    subject: 'Physics',
    period: 1,
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'stu-4',
    studentId: 'STU-10248',
    name: 'Kavya Nair',
    className: '10-B',
    section: 'B',
    attendancePercentage: 91,
    status: 'Present',
    presentDays: 91,
    absentDays: 9,
    parentName: 'Ramesh Nair',
    parentPhone: '+91 98765 77665',
    parentEmail: 'ramesh.nair@example.com',
    smsEnabled: true,
    emailEnabled: true,
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'stu-5',
    studentId: 'STU-10249',
    name: 'Michael Chen',
    className: '10-A',
    section: 'A',
    attendancePercentage: 84,
    status: 'Absent',
    presentDays: 84,
    absentDays: 16,
    parentName: 'David Chen',
    parentPhone: '+91 98763 33221',
    parentEmail: 'david.chen@example.com',
    smsEnabled: true,
    emailEnabled: true,
    absentFrom: '09:00 AM',
    absentTo: '04:00 PM',
    duration: '7 hours',
    subject: 'Biology',
    period: 1,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'stu-6',
    studentId: 'STU-10250',
    name: 'Sarah Jenkins',
    className: '10-B',
    section: 'B',
    attendancePercentage: 89,
    status: 'Absent',
    presentDays: 89,
    absentDays: 11,
    parentName: 'Mark Jenkins',
    parentPhone: '+91 98762 11223',
    parentEmail: 'mark.jenkins@example.com',
    smsEnabled: true,
    emailEnabled: false,
    absentFrom: '09:00 AM',
    absentTo: '04:00 PM',
    duration: '7 hours',
    subject: 'Chemistry',
    period: 3,
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=250'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationLog[] = [
  {
    id: 'notif-1',
    studentId: 'STU-10245',
    studentName: 'Arun Kumar',
    event: 'Absent',
    channel: 'SMS',
    recipient: '+91 98765 43210',
    time: '09:42 AM',
    status: 'Delivered',
    message: 'Attendance Alert: Arun Kumar was marked absent from Class 10-A today from 9:00 AM to 4:00 PM. Current attendance: 72%. Please contact the institution if you have any questions. — ABC School'
  },
  {
    id: 'notif-2',
    studentId: 'STU-10245',
    studentName: 'Arun Kumar',
    event: 'Absent',
    channel: 'Email',
    recipient: 'raj@example.com',
    time: '09:42 AM',
    status: 'Delivered',
    message: 'Dear Parent/Guardian, Your student Arun Kumar was marked absent today. Class: 10-A. Date: August 11, 2026. Absent Time: 9:00 AM – 4:00 PM. Current Attendance: 72%.'
  },
  {
    id: 'notif-3',
    studentId: 'STU-10247',
    studentName: 'Rahul Menon',
    event: 'Absent',
    channel: 'Email',
    recipient: 'vijay.menon@example.com',
    time: '10:15 AM',
    status: 'Delivered',
    message: 'Dear Parent/Guardian, Your student Rahul Menon was marked absent today.'
  },
  {
    id: 'notif-4',
    studentId: 'STU-10247',
    studentName: 'Rahul Menon',
    event: 'Absent',
    channel: 'SMS',
    recipient: '+91 98764 99887',
    time: '10:15 AM',
    status: 'Failed',
    failureReason: 'Carrier connection timeout'
  },
  {
    id: 'notif-5',
    studentId: 'STU-10249',
    studentName: 'Michael Chen',
    event: 'Absent',
    channel: 'Email',
    recipient: 'david.chen@example.com',
    time: '11:00 AM',
    status: 'Delivered'
  }
];

export const INITIAL_REQUESTS: StudentRequest[] = [
  {
    id: 'req-1',
    studentId: 'STU-10245',
    studentName: 'Arun Kumar',
    className: '10-A',
    type: 'Attendance Correction',
    date: 'August 11, 2026',
    reason: 'Was present during second period lab session, marked absent by mistake.',
    status: 'Pending'
  },
  {
    id: 'req-2',
    studentId: 'STU-10246',
    studentName: 'Priya Sharma',
    className: '10-A',
    type: 'Permission Request',
    date: 'August 12, 2026',
    reason: 'Inter-school science competition participation.',
    status: 'Approved'
  },
  {
    id: 'req-3',
    studentId: 'STU-10247',
    studentName: 'Rahul Menon',
    className: '10-B',
    type: 'Leave Request',
    date: 'August 14, 2026',
    reason: 'Family medical emergency.',
    status: 'Pending'
  }
];

export const INITIAL_LEAVE: LeaveApplication[] = [
  {
    id: 'leave-1',
    studentId: 'STU-10245',
    studentName: 'Arun Kumar',
    className: '10-A',
    leaveType: 'Medical Leave',
    fromDate: 'Aug 12, 2026',
    toDate: 'Aug 13, 2026',
    days: 2,
    status: 'Pending'
  },
  {
    id: 'leave-2',
    studentId: 'STU-10248',
    studentName: 'Kavya Nair',
    className: '10-B',
    leaveType: 'Casual Leave',
    fromDate: 'Aug 15, 2026',
    toDate: 'Aug 16, 2026',
    days: 2,
    status: 'Approved'
  },
  {
    id: 'leave-3',
    studentId: 'STU-10250',
    studentName: 'Sarah Jenkins',
    className: '10-B',
    leaveType: 'Personal Leave',
    fromDate: 'Aug 18, 2026',
    toDate: 'Aug 18, 2026',
    days: 1,
    status: 'Rejected'
  }
];

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    title: 'Arun Kumar was marked absent',
    description: 'SMS automatically sent to Raj Kumar',
    time: '09:42 AM',
    type: 'absent'
  },
  {
    id: 'act-2',
    title: 'Priya Sharma was marked present',
    description: 'Attendance recorded for Class 10-A',
    time: '09:30 AM',
    type: 'present'
  },
  {
    id: 'act-3',
    title: 'Rahul Menon was marked absent',
    description: 'Email automatically sent to Vijay Menon',
    time: '09:15 AM',
    type: 'absent'
  }
];
