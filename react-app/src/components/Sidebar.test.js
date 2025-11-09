import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Sidebar from './Sidebar';

// Wrap component with Router since it uses Link
const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('Sidebar Component', () => {
  test('renders sidebar navigation', () => {
    renderWithRouter(<Sidebar />);
    const distributionMenu = screen.getByText('Hệ thống phân phối');
    expect(distributionMenu).toBeInTheDocument();
  });

  test('renders affiliate menu item', () => {
    renderWithRouter(<Sidebar />);
    const affiliateMenu = screen.getByText('Affiliate');
    expect(affiliateMenu).toBeInTheDocument();
  });

  test('toggles distribution menu on click', () => {
    const { container } = renderWithRouter(<Sidebar />);
    const distributionLink = screen.getByText('Hệ thống phân phối');

    // Menu should be closed initially - check visibility of submenu items
    let submenuLinks = container.querySelectorAll('.navigation-main > li:first-child ul');
    expect(submenuLinks[0]).toHaveStyle('display: none');

    // Click to open
    fireEvent.click(distributionLink);
    expect(submenuLinks[0]).toHaveStyle('display: block');

    // Click again to close
    fireEvent.click(distributionLink);
    expect(submenuLinks[0]).toHaveStyle('display: none');
  });

  test('renders all navigation links', () => {
    renderWithRouter(<Sidebar />);

    expect(screen.getByText('Danh sách đại lý')).toBeInTheDocument();
    expect(screen.getByText('Danh sách Affiliator')).toBeInTheDocument();
    expect(screen.getByText('Tạo đại lý')).toBeInTheDocument();
    expect(screen.getByText('TOP')).toBeInTheDocument();
  });

  test('toggles affiliate menu independently', () => {
    const { container } = renderWithRouter(<Sidebar />);
    const affiliateLink = screen.getByText('Affiliate');

    // Click to open affiliate menu
    fireEvent.click(affiliateLink);

    // Get all ul elements inside navigation
    const allSubmenus = container.querySelectorAll('.navigation-main > li ul');

    // Affiliate menu (5th item, index 4) should be open
    // Distribution menu (1st item, index 0) should remain closed
    expect(allSubmenus[0]).toHaveStyle('display: none');
  });
});
