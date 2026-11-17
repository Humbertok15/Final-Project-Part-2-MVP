import { useState } from 'react';
import { Plus, BookOpen, Trash2, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCourses } from '../contexts/CourseContext';

export default function Courses() {
  const { courses, assignments, addCourse, deleteCourse } = useCourses();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', code: '', instructor: '', description: '', color: 'violet' });
  function submit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.code.trim()) return;
    addCourse(form); setForm({ name: '', code: '', instructor: '', description: '', color: 'violet' }); setShowForm(false);
  }
  return (
    <>
      <div className="page-intro"><div><span className="eyebrow">YOUR LEARNING</span><h2>All courses</h2><p>Keep your classes organized in one place.</p></div><button className="button button-primary" onClick={() => setShowForm(v => !v)}><Plus size={17}/>{showForm ? 'Close form' : 'Add course'}</button></div>
      {showForm && <form className="panel course-form" onSubmit={submit}>
        <h3>Add a new course</h3>
        <div className="form-grid"><label>Course name<input required value={form.name} onChange={e => setForm({...form,name:e.target.value})} placeholder="e.g. Web Development"/></label><label>Course code<input required value={form.code} onChange={e => setForm({...form,code:e.target.value})} placeholder="e.g. CS 250"/></label><label>Instructor<input value={form.instructor} onChange={e => setForm({...form,instructor:e.target.value})} placeholder="Instructor name"/></label><label>Color<select value={form.color} onChange={e => setForm({...form,color:e.target.value})}><option value="violet">Violet</option><option value="blue">Blue</option><option value="orange">Orange</option><option value="green">Green</option></select></label></div>
        <label>Description<textarea rows="2" value={form.description} onChange={e => setForm({...form,description:e.target.value})} placeholder="What is this course about?"/></label>
        <button className="button button-primary">Save course</button>
      </form>}
      <div className="course-grid">{courses.map(course => {
        const count = assignments.filter(a => a.courseId === course.id).length;
        const done = assignments.filter(a => a.courseId === course.id && a.completed).length;
        return <article className="course-card" key={course.id}>
          <div className={`course-card-top ${course.color}`}><span className="course-symbol"><BookOpen size={23}/></span><span className="course-code">{course.code}</span></div>
          <div className="course-card-body"><h3>{course.name}</h3><p>{course.instructor || 'Instructor not set'}</p><p className="course-description">{course.description || 'No course description yet.'}</p><div className="course-card-footer"><span>{count} assignments · {done} completed</span><button className="icon-button danger" title="Delete course" onClick={() => { if (confirm(`Delete ${course.name} and its assignments?`)) deleteCourse(course.id); }}><Trash2 size={16}/></button></div><Link className="course-open" to={`/courses/${course.id}`}>View course <ArrowUpRight size={16}/></Link></div>
        </article>;
      })}</div>
      {courses.length === 0 && <div className="panel empty-state">No courses yet. Add your first course to get started.</div>}
    </>
  );
}
