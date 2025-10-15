import { render, screen } from '@testing-library/react';
import App from './App';
import { config } from './config';

test('renders the user\'s name', () => {
  render(<App />);
  const linkElement = screen.getByText(new RegExp(config.name, "i"));
  expect(linkElement).toBeInTheDocument();
});
