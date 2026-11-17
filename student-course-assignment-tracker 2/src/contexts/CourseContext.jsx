import { createContext, useContext, useEffect, useState } from 'react';

const CourseContext = createContext(null);
const STORAGE_KEY = 'student-tracker-data';

const starterData = {
  courses: [
    { id: 'c1', name: 'Data Science II', code: 'DS 220', instructor: 'Dr. Turner', color: 'violet', description: 'Explore data analysis, visualization, and applied data science.' },
    { id: 'c2', name: 'Programming', code: 'CS 210', instructor: 'Prof. Morgan', color: 'blue', description: 'Build problem-solving skills through programming projects.' },
    { id: 'c3', name: 'Economics', code: 'ECON 101', instructor: 'Dr. Lee', color: 'orange', description: 'Understand markets, incentives, and economic systems.' }
  ],
  assignments: [
    { id: 'a1', courseId: 'c1', title: 'Data Analysis Homework', dueDate: '2026-11-20', priority: 'High', notes: 'Complete the dataset analysis and submit the report.', completed: false },
    { id: 'a2', courseId: 'c2', title: 'React Component Project', dueDate: '2026-11-23', priority: 'Medium', notes: 'Build reusable components and test interactions.', completed: false },
    { id: 'a3', courseId: 'c3', title: 'Chapter 5 Quiz', dueDate: '2026-11-17', priority: 'High', notes: 'Review supply and demand concepts.', completed: true },
    { id: 'a4', courseId: 'c1', title: 'Research Reflection', dueDate: '2026-11-27', priority: 'Low', notes: 'Write a short reflection on the unit.', completed: false }
  ]
};

function loadInitial() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved?.courses && saved?.assignments ? saved : starterData;
  } catch { return starterData; }
}

export function CourseProvider({ children }) {
  const [data, setData] = useState(loadInitial);

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }, [data]);

  const addCourse = (course) => setData(d => ({
    ...d, courses: [...d.courses, { ...course, id: crypto.randomUUID() }]
  }));
  const updateCourse = (id, changes) => setData(d => ({
    ...d, courses: d.courses.map(c => c.id === id ? { ...c, ...changes } : c)
  }));
  const deleteCourse = (id) => setData(d => ({
    courses: d.courses.filter(c => c.id !== id),
    assignments: d.assignments.filter(a => a.courseId !== id)
  }));
  const addAssignment = (assignment) => setData(d => ({
    ...d, assignments: [...d.assignments, { ...assignment, id: crypto.randomUUID(), completed: false }]
  }));
  const updateAssignment = (id, changes) => setData(d => ({
    ...d, assignments: d.assignments.map(a => a.id === id ? { ...a, ...changes } : a)
  }));
  const deleteAssignment = (id) => setData(d => ({
    ...d, assignments: d.assignments.filter(a => a.id !== id)
  }));

  return (
    <CourseContext.Provider value={{
      ...data, addCourse, updateCourse, deleteCourse,
      addAssignment, updateAssignment, deleteAssignment
    }}>
      {children}
    </CourseContext.Provider>
  );
}

export function useCourses() {
  const value = useContext(CourseContext);
  if (!value) throw new Error('useCourses must be used within CourseProvider');
  return value;
}
