import { BookOpen, LayoutDashboard, UserRound, LogOut, GraduationCap } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/courses', label: 'My Courses', icon: BookOpen },
  { to: '/profile', label: 'My Profile', icon: UserRound }
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  return (
    <aside className="sidebar">
      <NavLink to="/dashboard" className="brand">
        <span className="brand-mark"><GraduationCap size={22} /></span>
        <span>Student<span className="brand-light">Tracker</span></span>
      </NavLink>
      <div className="nav-label">WORKSPACE</div>
      <nav className="side-nav">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Icon size={18} /> {label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="mini-user">
          <div className="avatar">{user?.name?.[0]?.toUpperCase() || 'S'}</div>
          <div><strong>{user?.name || 'Student'}</strong><span>{user?.role || 'Student'}</span></div>
        </div>
        <button className="logout-button" onClick={logout}><LogOut size={17} /> Sign out</button>
      </div>
    </aside>
  );
}
