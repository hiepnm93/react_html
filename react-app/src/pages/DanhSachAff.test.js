import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import DanhSachAff from './DanhSachAff';

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('DanhSachAff Page', () => {
  test('renders page title', () => {
    renderWithRouter(<DanhSachAff />);
    const title = screen.getByText('Danh sách Affiliate');
    expect(title).toBeInTheDocument();
  });

  test('renders search form with all inputs', () => {
    renderWithRouter(<DanhSachAff />);

    const nameInput = screen.getByPlaceholderText('Tên');
    const emailInput = screen.getByPlaceholderText('Email');
    const phoneInput = screen.getByPlaceholderText('Số điện thoại');

    expect(nameInput).toBeInTheDocument();
    expect(emailInput).toBeInTheDocument();
    expect(phoneInput).toBeInTheDocument();
  });

  test('renders search button', () => {
    renderWithRouter(<DanhSachAff />);
    const searchButton = screen.getByRole('button', { name: /tìm kiếm/i });
    expect(searchButton).toBeInTheDocument();
  });

  test('renders affiliate table', () => {
    renderWithRouter(<DanhSachAff />);

    // Check table headers
    expect(screen.getByText('Tên')).toBeInTheDocument();
    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByText('Số điện thoại')).toBeInTheDocument();
    expect(screen.getByText('Đại lý giới thiệu')).toBeInTheDocument();
    expect(screen.getByText('Ngày tạo')).toBeInTheDocument();
  });

  test('renders sample affiliate data', () => {
    renderWithRouter(<DanhSachAff />);

    expect(screen.getByText('Annabelle Doney')).toBeInTheDocument();
    expect(screen.getByText('annabelledoney@gmail.com')).toBeInTheDocument();
    expect(screen.getByText('0983304106')).toBeInTheDocument();
  });

  test('allows user to type in search fields', () => {
    renderWithRouter(<DanhSachAff />);

    const nameInput = screen.getByPlaceholderText('Tên');
    const emailInput = screen.getByPlaceholderText('Email');

    fireEvent.change(nameInput, { target: { value: 'Test Name' } });
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });

    expect(nameInput.value).toBe('Test Name');
    expect(emailInput.value).toBe('test@example.com');
  });

  test('renders breadcrumb navigation', () => {
    renderWithRouter(<DanhSachAff />);

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Hệ thống phân phối')).toBeInTheDocument();
  });
});
