import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import App from './App';

// The About section draws a 3D model with WebGL, which jsdom does not support.
vi.mock('./components/About', () => ({ default: () => null }));

test('renders the portfolio sections', () => {
  render(<App />);
  expect(screen.getByAltText('logo')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /download resume/i })).toBeInTheDocument();
});
