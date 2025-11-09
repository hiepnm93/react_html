import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  test('renders without crashing', () => {
    render(<App />);
  });

  test('redirects to login page by default', () => {
    render(<App />);
    // The app should redirect to /login and show login form
    const loginElements = screen.queryAllByText(/đăng nhập/i);
    expect(loginElements.length).toBeGreaterThan(0);
  });
});
