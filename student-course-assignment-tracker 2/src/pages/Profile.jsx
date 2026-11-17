import { useAuth } from '../contexts/AuthContext';
import { useCourses } from '../contexts/CourseContext';
import { BookOpen, CheckCircle2, ClipboardList, UserRound } from 'lucide-react';
import StatCard from '../components/StatCard';

export default function Profile() {
  const { user } = useAuth();
  const { courses, assignments } = useCourses();
  const completed = assignments.filter(a=>a.completed).length;
  const progress = assignments.length ? Math.round(completed / assignments.length * 100) : 0;
  return <>
    <section className="profile-hero"><div className="profile-avatar"><UserRound size={32}/></div><div><span className="eyebrow">STUDENT PROFILE</span><h2>{user?.name}</h2><p>{user?.email}</p><span className="role-pill">Student account</span></div></section>
    <div className="stats-grid profile-stats"><StatCard label="Active courses" value={courses.length} detail="Courses you're taking" icon={BookOpen}/><StatCard label="Total assignments" value={assignments.length} detail="Tasks in your tracker" icon={ClipboardList} tone="blue"/><StatCard label="Completed tasks" value={completed} detail="Work you've finished" icon={CheckCircle2} tone="green"/><StatCard label="Academic progress" value={`${progress}%`} detail="Completion rate" icon={UserRound} tone="orange"/></div>
    <section className="panel"><span className="eyebrow">ABOUT YOUR ACCOUNT</span><h2>Account information</h2><div className="detail-facts"><div><span>FULL NAME</span><strong>{user?.name}</strong></div><div><span>EMAIL ADDRESS</span><strong>{user?.email}</strong></div><div><span>ROLE</span><strong>Student</strong></div></div><p className="muted">This MVP stores demo account and academic data locally in your browser. It does not use a production authentication service or cloud database.</p></section>
  </>;
}
