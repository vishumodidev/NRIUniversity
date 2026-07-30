import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import FacultyForm from './FacultyForm';
import '@testing-library/jest-dom';

describe('FacultyForm Component', () => {
  it('renders all form fields and submit button', () => {
    render(<FacultyForm buttonText="Save Faculty" onSubmit={() => {}} />);

    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Department/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Designation/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Phone Number/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Save Faculty/i })).toBeInTheDocument();
  });

  it('pre-populates fields with initialData', () => {
    const initialData = {
      name: 'Jane Doe',
      email: 'jane@example.com',
      department: 'Physics',
      designation: 'Associate Professor',
      phone: '1234567890',
    };

    render(<FacultyForm buttonText="Save Faculty" initialData={initialData} onSubmit={() => {}} />);

    expect(screen.getByLabelText(/Full Name/i)).toHaveValue('Jane Doe');
    expect(screen.getByLabelText(/Email Address/i)).toHaveValue('jane@example.com');
    expect(screen.getByLabelText(/Department/i)).toHaveValue('Physics');
    expect(screen.getByLabelText(/Designation/i)).toHaveValue('Associate Professor');
    expect(screen.getByLabelText(/Phone Number/i)).toHaveValue('1234567890');
  });

  it('submits form data when fields are filled and form is submitted', () => {
    const handleSubmit = vi.fn();
    render(<FacultyForm buttonText="Save Faculty" onSubmit={handleSubmit} />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { name: 'name', value: 'John Smith' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { name: 'email', value: 'john@example.com' } });
    fireEvent.change(screen.getByLabelText(/Department/i), { target: { name: 'department', value: 'Chemistry' } });
    fireEvent.change(screen.getByLabelText(/Designation/i), { target: { name: 'designation', value: 'Lecturer' } });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { name: 'phone', value: '9876543210' } });

    fireEvent.click(screen.getByRole('button', { name: /Save Faculty/i }));

    expect(handleSubmit).toHaveBeenCalledWith({
      name: 'John Smith',
      email: 'john@example.com',
      department: 'Chemistry',
      designation: 'Lecturer',
      phone: '9876543210',
    });
  });
});
