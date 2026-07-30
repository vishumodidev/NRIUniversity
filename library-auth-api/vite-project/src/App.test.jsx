import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import App from './App';
import axios from 'axios';
import '@testing-library/jest-dom';

// Mock axios
vi.mock('axios');

describe('App Component', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('renders the navbar and the empty state of the home page', async () => {
    // Return empty list of faculties
    axios.get.mockResolvedValue({ data: [] });

    render(<App />);

    // Verify the loading state or empty list state is reached first (ensuring state updates are flushed)
    expect(await screen.findByText(/No faculty Members found/i)).toBeInTheDocument();

    // Verify Navbar renders
    expect(screen.getByText(/NRI University Library- Faculty Portal/i)).toBeInTheDocument();

    // Verify footer renders
    expect(screen.getByText(/NRI University Library Management System/i)).toBeInTheDocument();
  });
});
