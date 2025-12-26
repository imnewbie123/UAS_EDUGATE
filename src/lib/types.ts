export type Course = {
  id: string;
  code: string;
  name: string;
  description: string;
  credits: number;
  instructor: string;
};

export type Grade = {
  courseCode: string;
  courseName: string;
  grade: 'A' | 'B' | 'C' | 'D' | 'F' | 'In Progress';
  credits: number;
  semester: string;
};

export type ScheduleEvent = {
  id: string;
  courseName: string;
  courseCode: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  startTime: string; // e.g., "09:00"
  endTime: string;   // e.g., "10:30"
  location: string;
};

export type Notification = {
  id: string;
  title: string;
  date: string;
  read: boolean;
};
