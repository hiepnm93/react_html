import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Login from './Login';

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('Login Page', () => {
  test('renders login form', () => {
    renderWithRouter(<Login />);
    const heading = screen.getByText('Đăng nhập dashboard');
    expect(heading).toBeInTheDocument();
  });

  test('renders username and password inputs', () => {
    renderWithRouter(<Login />);
    const usernameInput = screen.getByPlaceholderText('Username');
    const passwordInput = screen.getByPlaceholderText('Password');

    expect(usernameInput).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();
  });

  test('renders login button', () => {
    renderWithRouter(<Login />);
    const loginButton = screen.getByRole('button', { name: /đăng nhập/i });
    expect(loginButton).toBeInTheDocument();
  });

  test('renders forgot password link', () => {
    renderWithRouter(<Login />);
    const forgotPasswordLink = screen.getByText('Quên mật khẩu?');
    expect(forgotPasswordLink).toBeInTheDocument();
  });

  test('allows user to type in username and password', () => {
    renderWithRouter(<Login />);
    const usernameInput = screen.getByPlaceholderText('Username');
    const passwordInput = screen.getByPlaceholderText('Password');

    fireEvent.change(usernameInput, { target: { value: 'testuser' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });

    expect(usernameInput.value).toBe('testuser');
    expect(passwordInput.value).toBe('password123');
  });

  test('renders register button', () => {
    renderWithRouter(<Login />);
    const registerButton = screen.getByRole('button', { name: /đăng ký ngay/i });
    expect(registerButton).toBeInTheDocument();
  });
});
