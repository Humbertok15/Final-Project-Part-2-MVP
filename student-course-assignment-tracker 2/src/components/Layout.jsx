import { Outlet, useLocation } from 'react-router-dom';
import { Bell, Search } from 'lucide-react';
import Sidebar from './Sidebar';
import { useAuth } from '../contexts/AuthContext';

const titles = {
  '/dashboard': 'Dashboard', '/courses': 'My Courses', '/profile': 'My Profile'
};

export default function Layout() {
  const location = useLocation();
  const { user } = useAuth();
  const title = titles[location.pathname] || (location.pathname.startsWith('/courses/') ? 'Course Details' : 'Assignment Details');
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-area">
        <header className="topbar">
          <div><div className="eyebrow">STUDENT WORKSPACE</div><h1>{title}</h1></div>
          <div className="topbar-right"><button className="icon-button" aria-label="Notifications"><Bell size={19} /></button><div className="top-user"><div className="avatar">{user?.name?.[0]?.toUpperCase()}</div><span>{user?.name}</span></div></div>
        </header>
        <div className="page-content"><Outlet /></div>
        <footer className="footer">StudentTracker <span>·</span> Stay organized, stay ahead.</footer>
      </main>
    </div>
  );
}
