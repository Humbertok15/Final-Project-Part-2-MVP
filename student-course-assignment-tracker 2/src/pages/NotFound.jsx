import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return <main className="not-found"><Compass size={42}/><span className="eyebrow">404 ERROR</span><h1>Page not found</h1><p>The page you're looking for doesn't exist or may have moved.</p><Link to="/dashboard" className="button button-primary">Return to dashboard</Link></main>;
}
