import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, LockKeyhole, UserRound } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('Humberto Robinson');
  const [email, setEmail] = useState('student@example.com');
  const [password, setPassword] = useState('student123');
  const [error, setError] = useState('');
  if (user) return <Navigate to="/dashboard" replace />;

  function submit(e) {
    e.preventDefault();
    if (!email.includes('@') || password.length < 4) { setError('Enter a valid email and a password with at least 4 characters.'); return; }
    login({ name, email }); navigate('/dashboard');
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-brand"><span className="brand-mark"><GraduationCap size={25} /></span><span>Student<span className="brand-light">Tracker</span></span></div>
        <div className="login-intro"><span className="eyebrow">YOUR ACADEMIC SPACE</span><h1>Welcome back</h1><p>Log in to keep your learning on track.</p></div>
        <form onSubmit={submit} className="login-form">
          <label>Full name<div className="field-wrap"><UserRound size={17} /><input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" /></div></label>
          <label>Email address<div className="field-wrap"><Mail size={17} /><input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></div></label>
          <label>Password<div className="field-wrap"><LockKeyhole size={17} /><input type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" /></div></label>
          {error && <p className="error-text" role="alert">{error}</p>}
          <button className="button button-primary button-full">Log in to dashboard</button>
        </form>
        <p className="demo-note">Demo login: use any valid email and a password of at least 4 characters. This MVP uses local demo authentication, not a production account system.</p>
      </section>
      <div className="login-decoration"><div className="decor-circle circle-one"></div><div className="decor-circle circle-two"></div><div className="login-quote"><GraduationCap size={34}/><h2>Make space for what matters.</h2><p>Your courses, assignments, and goals — all in one place.</p></div></div>
    </main>
  );
}
