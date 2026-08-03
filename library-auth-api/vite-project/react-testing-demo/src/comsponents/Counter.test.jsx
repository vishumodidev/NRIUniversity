import { render, screen, fireEvent } from '@testing-library/react';
import { Counter } from './Counter';

test('increments counter', () => {
    render(<Counter />);
    const countVal = screen.getByTestId('count');
    const button = screen.getByText('Increment');
    expect(countVal.textContent).toBe('Count: 0');
    fireEvent.click(button);
    expect(countVal.textContent).toBe('Count: 1');
});

test('decrements counter', () => {
    render(<Counter />);
    const countVal = screen.getByTestId('count');
    const button = screen.getByText('Decrement');
    expect(countVal.textContent).toBe('Count: 0');
    fireEvent.click(button);
    expect(countVal.textContent).toBe('Count: -1');
});
