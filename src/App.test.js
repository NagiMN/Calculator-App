import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('performs a basic calculation', () => {
  render(<App />);
  const display = screen.getByRole('textbox');

  fireEvent.click(screen.getByRole('button', { name: '7' }));
  fireEvent.click(screen.getByRole('button', { name: '+' }));
  fireEvent.click(screen.getByRole('button', { name: '8' }));
  fireEvent.click(screen.getByRole('button', { name: '=' }));

  expect(display).toHaveValue('15');
});
