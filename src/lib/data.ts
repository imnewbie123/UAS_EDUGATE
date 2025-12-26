import type { Course, Grade, ScheduleEvent, Notification } from './types';

export const courses: Course[] = [
  { id: '1', code: 'CS101', name: 'Introduction to Computer Science', description: 'Learn the fundamentals of programming and computer science.', credits: 3, instructor: 'Dr. Ada Lovelace' },
  { id: '2', code: 'MA203', name: 'Linear Algebra', description: 'Explore vector spaces, matrices, and linear mappings.', credits: 3, instructor: 'Dr. Carl Gauss' },
  { id: '3', code: 'PHY201', name: 'University Physics I', description: 'Mechanics, heat, and sound.', credits: 4, instructor: 'Dr. Isaac Newton' },
  { id: '4', code: 'ENG101', name: 'English Composition', description: 'Develop skills in college-level writing.', credits: 3, instructor: 'Dr. Virginia Woolf' },
  { id: '5', code: 'HIS101', name: 'World History', description: 'A survey of world history from ancient times to the present.', credits: 3, instructor: 'Dr. Herodotus' },
  { id: '6', code: 'ART100', name: 'Introduction to Art History', description: 'An introduction to the history of art from the ancient world to the present day.', credits: 3, instructor: 'Dr. Vincent van Gogh' },
];

export const grades: Grade[] = [
  { courseCode: 'CS101', courseName: 'Introduction to Computer Science', grade: 'A', credits: 3, semester: 'Fall 2023' },
  { courseCode: 'MA203', courseName: 'Linear Algebra', grade: 'B', credits: 3, semester: 'Fall 2023' },
  { courseCode: 'PHY201', courseName: 'University Physics I', grade: 'In Progress', credits: 4, semester: 'Spring 2024' },
  { courseCode: 'ENG101', courseName: 'English Composition', grade: 'In Progress', credits: 3, semester: 'Spring 2024' },
];

export const schedule: ScheduleEvent[] = [
  { id: '1', courseName: 'University Physics I', courseCode: 'PHY201', day: 'Monday', startTime: '09:00', endTime: '10:30', location: 'Science Hall 101' },
  { id: '2', courseName: 'English Composition', courseCode: 'ENG101', day: 'Monday', startTime: '11:00', endTime: '12:30', location: 'Liberal Arts 210' },
  { id: '3', courseName: 'University Physics I', courseCode: 'PHY201', day: 'Wednesday', startTime: '09:00', endTime: '10:30', location: 'Science Hall 101' },
  { id: '4', courseName: 'English Composition', courseCode: 'ENG101', day: 'Wednesday', startTime: '11:00', endTime: '12:30', location: 'Liberal Arts 210' },
  { id: '5', courseName: 'Linear Algebra', courseCode: 'MA203', day: 'Tuesday', startTime: '14:00', endTime: '15:30', location: 'Eng. Building 303' },
  { id: '6', courseName: 'Linear Algebra', courseCode: 'MA203', day: 'Thursday', startTime: '14:00', endTime: '15:30', location: 'Eng. Building 303' },
];

export const notifications: Notification[] = [
    { id: '1', title: 'Spring 2024 registration is now open.', date: '2024-03-15', read: false },
    { id: '2', title: 'Tuition payment deadline is April 1st.', date: '2024-03-10', read: false },
    { id: '3', title: 'Library will be closed for maintenance on March 20th.', date: '2024-03-05', read: true },
    { id: '4', title: 'Welcome back to campus! Have a great semester.', date: '2024-01-15', read: true },
];
