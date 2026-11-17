import { BookOpen, ClipboardList, CheckCircle2, TrendingUp, Plus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCourses } from '../contexts/CourseContext';
import StatCard from '../components/StatCard';
import AssignmentCard from '../components/AssignmentCard';
import BookSearch from '../components/BookSearch';

export default function Dashboard() {
  const { user } = useAuth();
  const { courses, assignments } = useCourses();
  const completed = assignments.filter(a => a.completed).length;
  const pending = assignments.filter(a => !a.completed).length;
  const progress = assignments.length ? Math.round(completed / assignments.length * 100) : 0;
  const upcoming = assignments.filter(a => !a.completed).sort((a,b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 4);
  return (
    <>
      <section className="welcome-banner">
        <div><span className="eyebrow">MONDAY MOTIVATION</span><h2>Welcome back, {user?.name?.split(' ')[0]} <span>✦</span></h2><p>A little progress each day adds up to big results. Let's make today count.</p></div>
        <div className="banner-art"><div className="art-book"><BookOpen size={38}/></div><div className="art-star">✦</div></div>
      </section>
      <section className="stats-grid">
        <StatCard label="Active courses" value={courses.length} detail="Your current classes" icon={BookOpen} tone="violet"/>
        <StatCard label="Pending tasks" value={pending} detail="Assignments to complete" icon={ClipboardList} tone="blue"/>
        <StatCard label="Completed" value={completed} detail="Tasks finished" icon={CheckCircle2} tone="green"/>
        <StatCard label="Overall progress" value={`${progress}%`} detail="Based on completed tasks" icon={TrendingUp} tone="orange"/>
      </section>
      <div className="dashboard-grid">
        <section className="panel">
          <div className="section-heading"><div><span className="eyebrow">STAY ON TOP OF IT</span><h2>Upcoming assignments</h2></div><Link to="/courses" className="text-link">View courses <ArrowRight size={15}/></Link></div>
          {upcoming.length ? <div className="assignment-list">{upcoming.map(a => <AssignmentCard key={a.id} assignment={a}/>)}</div> : <div className="empty-state">You're all caught up. Great work!</div>}
        </section>
        <section className="panel progress-panel">
          <div className="section-heading"><div><span className="eyebrow">YOUR ACHIEVEMENT</span><h2>Progress overview</h2></div></div>
          <div className="progress-ring" style={{'--progress': `${progress}%`}}><div><strong>{progress}%</strong><span>Completed</span></div></div>
          <div className="progress-legend"><span><i className="legend-dot done"></i>Completed <strong>{completed}</strong></span><span><i className="legend-dot todo"></i>Remaining <strong>{pending}</strong></span></div>
          <Link to="/profile" className="button button-soft button-full">View my progress</Link>
        </section>
      </div>
      <BookSearch />
    </>
  );
}
