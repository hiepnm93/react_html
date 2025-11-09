import React from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const Layout = ({ children, showSidebar = true }) => {
  return (
    <div>
      <Navbar />
      <div className="page-container">
        <div className="page-content">
          {showSidebar && <Sidebar />}
          <div className="content-wrapper">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
