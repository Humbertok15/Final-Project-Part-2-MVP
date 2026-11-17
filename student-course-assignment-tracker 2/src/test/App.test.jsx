import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../contexts/AuthContext';
import { CourseProvider, useCourses } from '../contexts/CourseContext';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';

function Providers({ children }) {
  return <MemoryRouter><AuthProvider><CourseProvider>{children}</CourseProvider></AuthProvider></MemoryRouter>;
}

describe('Student Tracker MVP', () => {
  it('renders the login form and demo helper text', () => {
    render(<Providers><Login /></Providers>);
    expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /log in to dashboard/i })).toBeInTheDocument();
    expect(screen.getByText(/demo login/i)).toBeInTheDocument();
  });

  it('shows dashboard course and assignment overview', () => {
    render(<Providers><Dashboard /></Providers>);
    expect(screen.getByText(/active courses/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /upcoming assignments/i })).toBeInTheDocument();
    expect(screen.getByText(/textbook finder/i)).toBeInTheDocument();
  });

  it('allows a user to complete an assignment', () => {
    function TestToggle() {
      const { assignments, updateAssignment } = useCourses();
      const first = assignments[0];
      return <><button onClick={() => updateAssignment(first.id, { completed: true })}>Complete first</button><span>{String(first.completed)}</span></>;
    }
    render(<Providers><TestToggle /></Providers>);
    expect(screen.getByText('false')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /complete first/i }));
    expect(screen.getByText('true')).toBeInTheDocument();
  });
});
