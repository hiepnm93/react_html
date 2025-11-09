import { render, screen, fireEvent } from '@testing-library/react';
import Navbar from './Navbar';

describe('Navbar Component', () => {
  test('renders navbar with Dashboard brand', () => {
    render(<Navbar />);
    const brandElement = screen.getByText('Dashboard');
    expect(brandElement).toBeInTheDocument();
  });

  test('renders language dropdown', () => {
    const { container } = render(<Navbar />);
    const languageDropdown = container.querySelector('.dropdown.language-switch');
    expect(languageDropdown).toBeInTheDocument();
    expect(languageDropdown).toHaveTextContent('English');
  });

  test('renders user dropdown with Victoria', () => {
    render(<Navbar />);
    const userElement = screen.getByText('Victoria');
    expect(userElement).toBeInTheDocument();
  });

  test('toggles language dropdown on click', () => {
    const { container } = render(<Navbar />);
    const dropdownLi = container.querySelector('.dropdown.language-switch');
    const languageDropdown = dropdownLi.querySelector('.dropdown-toggle');

    // Click to open
    fireEvent.click(languageDropdown);

    // Verify the parent li has open class using container
    expect(dropdownLi).toHaveClass('open');

    // Check if dropdown menu is visible by looking for Deutsch option
    const deutschOption = screen.getByText('Deutsch');
    expect(deutschOption).toBeInTheDocument();
  });

  test('renders notification badge', () => {
    render(<Navbar />);
    const badge = screen.getByText('9');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass('badge');
  });
});
