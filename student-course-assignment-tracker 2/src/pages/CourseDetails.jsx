import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { useCourses } from '../contexts/CourseContext';
import AssignmentCard from '../components/AssignmentCard';
import BookSearch from '../components/BookSearch';

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, assignments, addAssignment, deleteCourse } = useCourses();
  const course = courses.find(c => c.id === id);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', dueDate: '', priority: 'Medium', notes: '' });
  if (!course) return <section className="panel"><h2>Course not found</h2><Link to="/courses" className="text-link">Back to courses</Link></section>;
  const courseAssignments = assignments.filter(a => a.courseId === id).sort((a,b) => a.dueDate.localeCompare(b.dueDate));
  function submit(e) {
    e.preventDefault();
    addAssignment({ ...form, courseId: id }); setForm({ title: '', dueDate: '', priority: 'Medium', notes: '' }); setShowForm(false);
  }
  return <>
    <Link to="/courses" className="back-link"><ArrowLeft size={16}/> Back to courses</Link>
    <section className={`course-hero ${course.color}`}><span className="course-symbol"><BookOpen size={26}/></span><span className="eyebrow">{course.code}</span><h2>{course.name}</h2><p>{course.instructor || 'Instructor not set'}</p><p>{course.description}</p><button className="button button-light" onClick={() => { if (confirm(`Delete ${course.name}?`)) { deleteCourse(id); navigate('/courses'); } }}><Trash2 size={16}/> Delete course</button></section>
    <section className="panel">
      <div className="section-heading"><div><span className="eyebrow">COURSE WORK</span><h2>Assignments</h2></div><button className="button button-primary" onClick={() => setShowForm(v => !v)}><Plus size={16}/> Add assignment</button></div>
      {showForm && <form className="inline-form" onSubmit={submit}><label>Assignment title<input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Assignment name"/></label><label>Due date<input type="date" required value={form.dueDate} onChange={e=>setForm({...form,dueDate:e.target.value})}/></label><label>Priority<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}><option>Low</option><option>Medium</option><option>High</option></select></label><label>Notes<input value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Optional notes"/></label><button className="button button-primary">Save assignment</button></form>}
      {courseAssignments.length ? <div className="assignment-list">{courseAssignments.map(a=><AssignmentCard key={a.id} assignment={a}/>)}</div> : <div className="empty-state">No assignments for this course yet.</div>}
    </section>
    <BookSearch/>
  </>;
}
