import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();

    if (!form.email.includes('@')) {
      setError('Please enter a valid email.');
      return;
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    localStorage.setItem(
      'registered-user',
      JSON.stringify(form)
    );

    navigate('/login');
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <h1>Create Account</h1>

        <form onSubmit={submit}>
          <input
            placeholder="Full Name"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value.replace(/[<>]/g, '')
              })
            }
          />

          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value
              })
            }
          />

          {error && <p>{error}</p>}

          <button>Create Account</button>
        </form>

        <Link to="/login">
          Already have an account?
        </Link>
      </section>
    </main>
  );
}
