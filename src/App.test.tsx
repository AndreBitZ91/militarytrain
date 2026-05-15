import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders HQ COMMAND header', () => {
  render(<App />);
  const headerElement = screen.getByText(/HQ COMMAND/i);
  expect(headerElement).toBeInTheDocument();
});
