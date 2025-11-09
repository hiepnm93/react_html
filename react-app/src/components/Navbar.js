import React, { useState } from 'react';

const Navbar = () => {
  const [languageOpen, setLanguageOpen] = useState(false);
  const [messagesOpen, setMessagesOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="navbar navbar-default header-highlight">
      <div className="navbar-header bgBlueKT">
        <a className="navbar-brand" href="/">
          <span className="textWhite font20">Dashboard</span>
        </a>
        <ul className="nav navbar-nav visible-xs-block">
          <li>
            <a data-toggle="collapse" data-target="#navbar-mobile">
              <i className="icon-tree5"></i>
            </a>
          </li>
          <li>
            <a className="sidebar-mobile-main-toggle">
              <i className="icon-paragraph-justify3"></i>
            </a>
          </li>
        </ul>
      </div>
      <div className="navbar-collapse collapse" id="navbar-mobile">
        <ul className="nav navbar-nav">
          <li>
            <a className="sidebar-control sidebar-main-toggle hidden-xs">
              <i className="icon-paragraph-justify3"></i>
            </a>
          </li>
        </ul>
        <div className="navbar-right">
          <ul className="nav navbar-nav">
            <li className={`dropdown language-switch ${languageOpen ? 'open' : ''}`}>
              <a
                className="dropdown-toggle"
                onClick={() => setLanguageOpen(!languageOpen)}
                style={{ cursor: 'pointer' }}
              >
                <img src="/images/flags/gb.png" className="position-left" alt="" />
                English
                <span className="caret"></span>
              </a>
              <ul className="dropdown-menu">
                <li>
                  <a className="deutsch" style={{ cursor: 'pointer' }}>
                    <img src="/images/flags/de.png" alt="" /> Deutsch
                  </a>
                </li>
                <li>
                  <a className="ukrainian" style={{ cursor: 'pointer' }}>
                    <img src="/images/flags/ua.png" alt="" /> Українська
                  </a>
                </li>
                <li>
                  <a className="english" style={{ cursor: 'pointer' }}>
                    <img src="/images/flags/gb.png" alt="" /> English
                  </a>
                </li>
                <li>
                  <a className="espana" style={{ cursor: 'pointer' }}>
                    <img src="/images/flags/es.png" alt="" /> España
                  </a>
                </li>
                <li>
                  <a className="russian" style={{ cursor: 'pointer' }}>
                    <img src="/images/flags/ru.png" alt="" /> Русский
                  </a>
                </li>
              </ul>
            </li>
            <li className={`dropdown ${messagesOpen ? 'open' : ''}`}>
              <a
                className="dropdown-toggle"
                onClick={() => setMessagesOpen(!messagesOpen)}
                style={{ cursor: 'pointer' }}
              >
                <i className="icon-bell2"></i>
                <span className="visible-xs-inline-block position-right">Messages</span>
                <span className="badge bg-warning-400">9</span>
              </a>
              <div className="dropdown-menu dropdown-content">
                <div className="dropdown-content-heading">
                  Messages update
                  <ul className="icons-list">
                    <li>
                      <a href="#" style={{ cursor: 'pointer' }}>
                        <i className="icon-sync"></i>
                      </a>
                    </li>
                  </ul>
                </div>
                <ul className="media-list dropdown-content-body width-350">
                  <li className="media">
                    <div className="media-left">
                      <a href="#" className="btn border-primary text-primary btn-flat btn-rounded btn-icon btn-sm">
                        <i className="icon-git-pull-request"></i>
                      </a>
                    </div>
                    <div className="media-body">
                      Drop the IE <a href="#">specific hacks</a> for temporal inputs
                      <div className="media-annotation">4 minutes ago</div>
                    </div>
                  </li>
                </ul>
              </div>
            </li>
            <li className={`dropdown dropdown-user ${userOpen ? 'open' : ''}`}>
              <a
                className="dropdown-toggle"
                onClick={() => setUserOpen(!userOpen)}
                style={{ cursor: 'pointer' }}
              >
                <img src="/images/placeholder.jpg" alt="" />
                <span>Victoria</span>
                <i className="caret"></i>
              </a>
              <ul className="dropdown-menu dropdown-menu-right">
                <li>
                  <a href="#" style={{ cursor: 'pointer' }}>
                    <i className="icon-user-plus"></i> My profile
                  </a>
                </li>
                <li>
                  <a href="#" style={{ cursor: 'pointer' }}>
                    <i className="icon-coins"></i> My balance
                  </a>
                </li>
                <li>
                  <a href="#" style={{ cursor: 'pointer' }}>
                    <span className="badge bg-teal-400 pull-right">58</span>
                    <i className="icon-comment-discussion"></i> Messages
                  </a>
                </li>
                <li className="divider"></li>
                <li>
                  <a href="#" style={{ cursor: 'pointer' }}>
                    <i className="icon-cog5"></i> Account settings
                  </a>
                </li>
                <li>
                  <a href="#" style={{ cursor: 'pointer' }}>
                    <i className="icon-switch2"></i> Logout
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
