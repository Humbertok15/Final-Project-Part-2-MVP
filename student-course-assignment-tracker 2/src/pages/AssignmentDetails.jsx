import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Trash2 } from 'lucide-react';
import { useCourses } from '../contexts/CourseContext';

export default function AssignmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { assignments, courses, updateAssignment, deleteAssignment } = useCourses();
  const assignment = assignments.find(a => a.id === id);
  const [notes, setNotes] = useState(assignment?.notes || '');
  if (!assignment) return <section className="panel"><h2>Assignment not found</h2><Link to="/dashboard" className="text-link">Back to dashboard</Link></section>;
  const course = courses.find(c => c.id === assignment.courseId);
  function saveNotes() { updateAssignment(id, { notes }); }
  function remove() { if (confirm('Delete this assignment?')) { deleteAssignment(id); navigate(course ? `/courses/${course.id}` : '/dashboard'); } }
  return <>
    <Link to={course ? `/courses/${course.id}` : '/dashboard'} className="back-link"><ArrowLeft size={16}/> Back</Link>
    <section className="panel detail-panel">
      <span className="eyebrow">ASSIGNMENT DETAILS</span>
      <div className="detail-heading"><h2>{assignment.title}</h2><span className={`priority priority-${assignment.priority.toLowerCase()}`}>{assignment.priority} priority</span></div>
      <div className="detail-facts"><div><span>COURSE</span><strong>{course?.name || 'Course unavailable'}</strong></div><div><span>DUE DATE</span><strong>{assignment.dueDate}</strong></div><div><span>STATUS</span><strong>{assignment.completed ? 'Completed' : 'In progress'}</strong></div></div>
      <label className="notes-label">Notes<textarea rows="6" value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Add instructions or reminders..."/></label>
      <div className="detail-actions"><button className="button button-primary" onClick={()=>updateAssignment(id,{completed:!assignment.completed})}><CheckCircle2 size={17}/>{assignment.completed ? 'Mark incomplete' : 'Mark complete'}</button><button className="button button-soft" onClick={saveNotes}>Save notes</button><button className="button button-outline-danger" onClick={remove}><Trash2 size={16}/> Delete</button></div>
    </section>
  </>;
}
