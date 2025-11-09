import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (menuKey) => {
    setOpenMenus(prev => ({
      ...prev,
      [menuKey]: !prev[menuKey]
    }));
  };

  return (
    <div className="sidebar sidebar-main bgBlueKT">
      <div className="sidebar-content">
        <div className="sidebar-category sidebar-category-visible">
          <div className="category-content no-padding">
            <ul className="navigation navigation-main navigation-accordion">
              <li className={openMenus.distribution ? 'active' : ''}>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleMenu('distribution');
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <i className="icon-users4"></i>
                  <span>Hệ thống phân phối</span>
                </a>
                <ul style={{ display: openMenus.distribution ? 'block' : 'none' }}>
                  <li>
                    <Link to="/danh-sach-dai-ly">Danh sách đại lý</Link>
                  </li>
                  <li>
                    <Link to="/danh-sach-aff">Danh sách Affiliator</Link>
                  </li>
                  <li>
                    <Link to="/tao-dai-ly">Tạo đại lý</Link>
                  </li>
                </ul>
              </li>
              <li>
                <a href="#">
                  <i className="icon-cart"></i>
                  <span>Đơn hàng</span>
                </a>
                <ul>
                  <li>
                    <a href="#">Danh sách bán lẻ</a>
                  </li>
                  <li>
                    <a href="#">Danh sách bán sỉ</a>
                  </li>
                  <li>
                    <a href="#">Danh sách Affiliate</a>
                  </li>
                  <li>
                    <a href="#">Tạo đơn bán lẻ</a>
                  </li>
                </ul>
              </li>
              <li>
                <a href="#">
                  <i className="icon-user-tie"></i>
                  <span>Khách hàng</span>
                </a>
                <ul>
                  <li>
                    <a href="#">Danh sách</a>
                  </li>
                </ul>
              </li>
              <li>
                <a href="#">
                  <i className="icon-gift"></i>
                  <span>Coupon</span>
                </a>
                <ul>
                  <li>
                    <a href="#">Danh sách</a>
                  </li>
                  <li>
                    <a href="#">Phát coupon cho đại lý</a>
                  </li>
                </ul>
              </li>
              <li className={openMenus.affiliate ? 'active' : ''}>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleMenu('affiliate');
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <i className="fa fa-adn"></i>
                  <span>Affiliate</span>
                </a>
                <ul style={{ display: openMenus.affiliate ? 'block' : 'none' }}>
                  <li>
                    <Link to="/top-aff">TOP</Link>
                  </li>
                  <li>
                    <a href="#">Video hướng dẫn</a>
                  </li>
                  <li>
                    <Link to="/link-aff">Link AFF</Link>
                  </li>
                  <li>
                    <Link to="/tao-moi-aff">Tạo mới AFF</Link>
                  </li>
                </ul>
              </li>
              <li>
                <a href="#">
                  <i className="icon-user-lock"></i>
                  <span>Phân quyền</span>
                </a>
                <ul>
                  <li>
                    <Link to="/danh-sach-quan-tri">Danh sách quản trị</Link>
                  </li>
                  <li>
                    <Link to="/tao-quan-tri">Tạo mới</Link>
                  </li>
                </ul>
              </li>
              <li>
                <a href="#">
                  <i className="icon-hammer-wrench"></i>
                  <span>Công cụ</span>
                </a>
                <ul>
                  <li>
                    <a href="#">Các mẫu email</a>
                  </li>
                </ul>
              </li>
              <li>
                <a href="#">
                  <i className="icon-graph"></i>
                  <span>Báo cáo</span>
                </a>
                <ul>
                  <li>
                    <a href="#">Tổng</a>
                  </li>
                  <li>
                    <a href="#">Doanh thu Affiliate</a>
                  </li>
                  <li>
                    <a href="#">Doanh thu bán sỉ</a>
                  </li>
                  <li>
                    <a href="#">Xem theo đại lý</a>
                  </li>
                  <li>
                    <Link to="/thanh-toan">Thanh toán</Link>
                  </li>
                  <li>
                    <Link to="/lich-su-thanh-toan">Lịch sử thanh toán</Link>
                  </li>
                </ul>
              </li>
              <li>
                <a href="#">
                  <i className="icon-key"></i>
                  <span>License Key</span>
                </a>
                <ul>
                  <li>
                    <a href="#">Danh sách</a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
