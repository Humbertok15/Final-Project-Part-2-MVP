import { CalendarDays, CheckCircle2, Circle, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCourses } from '../contexts/CourseContext';

export default function AssignmentCard({ assignment, compact = false }) {
  const { courses, updateAssignment } = useCourses();
  const course = courses.find(c => c.id === assignment.courseId);
  return (
    <article className={`assignment-card ${assignment.completed ? 'is-complete' : ''}`}>
      <button className="complete-toggle" aria-label={assignment.completed ? 'Mark incomplete' : 'Mark complete'}
        onClick={() => updateAssignment(assignment.id, { completed: !assignment.completed })}>
        {assignment.completed ? <CheckCircle2 size={20} /> : <Circle size={20} />}
      </button>
      <div className="assignment-main">
        <Link to={`/assignments/${assignment.id}`} className="assignment-title">{assignment.title}</Link>
        <div className="assignment-meta">{course?.name || 'Course'} <span>·</span> <CalendarDays size={13} /> {assignment.dueDate}</div>
      </div>
      {!compact && <span className={`priority priority-${assignment.priority.toLowerCase()}`}>{assignment.priority}</span>}
      <Link className="small-arrow" to={`/assignments/${assignment.id}`} aria-label={`View ${assignment.title}`}><ArrowUpRight size={17} /></Link>
    </article>
  );
}
