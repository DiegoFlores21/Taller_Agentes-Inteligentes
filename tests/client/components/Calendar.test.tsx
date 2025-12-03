import React from 'react';
import { render, screen } from '@testing-library/react';
import Calendar from '../../../src/components/Calendar/Calendar';

describe('Calendar Component', () => {
  test('renders calendar heading', () => {
    render(<Calendar />);
    const headingElement = screen.getByText(/Calendar/i);
    expect(headingElement).toBeInTheDocument();
  });

  // Additional tests can be added here
});