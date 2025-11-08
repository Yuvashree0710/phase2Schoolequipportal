import React, { Component } from 'react';
import './Navigation.css';

class Navigation extends Component {
  state = {
    isMobileMenuOpen: false,
    showUserDropdown: false
  };

  componentDidMount() {
    // Close mobile menu on window resize
    window.addEventListener('resize', this.handleResize);
  }

  componentWillUnmount() {
    window.removeEventListener('resize', this.handleResize);
  }

  handleResize = () => {
    if (window.innerWidth > 768 && this.state.isMobileMenuOpen) {
      this.setState({ isMobileMenuOpen: false });
    }
  };

  toggleMobileMenu = () => {
    this.setState(prevState => ({
      isMobileMenuOpen: !prevState.isMobileMenuOpen
    }));
  };

  toggleUserDropdown = () => {
    this.setState(prevState => ({
      showUserDropdown: !prevState.showUserDropdown
    }));
  };

  handleNavClick = (page) => {
    this.props.onNavigate(page);
    // Close mobile menu after navigation
    if (this.state.isMobileMenuOpen) {
      this.setState({ isMobileMenuOpen: false });
    }
  };

  handleLogout = () => {
    this.setState({ showUserDropdown: false });
    this.props.onLogout();
  };

  // Get role badge color
  getRoleBadgeClass = () => {
    const { userRole } = this.props;
    switch (userRole) {
      case 'admin':
        return 'role-badge role-admin';
      case 'staff':
        return 'role-badge role-staff';
      case 'student':
        return 'role-badge role-student';
      default:
        return 'role-badge';
    }
  };

  // Check if user has admin or staff privileges
  hasManagementAccess = () => {
    const { userRole } = this.props;
    return userRole === 'admin' || userRole === 'staff';
  };

  render() {
    const { currentPage, userRole, userInfo } = this.props;
    const { isMobileMenuOpen, showUserDropdown } = this.state;

    return (
      <nav className="navigation" role="navigation" aria-label="Main navigation">
        <div className="nav-container">
          {/* Logo/Brand */}
          <div className="nav-brand">
            <div className="brand-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="8" width="24" height="20" rx="2" stroke="white" strokeWidth="2" fill="none"/>
                <path d="M8 12h16M8 16h16M8 20h12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="22" cy="22" r="2" fill="white"/>
              </svg>
            </div>
            <h1 className="brand-title">ABC School Equipment Portal</h1>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className={`mobile-menu-toggle ${isMobileMenuOpen ? 'open' : ''}`}
            onClick={this.toggleMobileMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>

          {/* Navigation Menu */}
          <div className={`nav-menu ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            <div className="nav-links">
              <button
                className={`nav-link ${currentPage === 'dashboard' ? 'active' : ''}`}
                onClick={() => this.handleNavClick('dashboard')}
                aria-current={currentPage === 'dashboard' ? 'page' : undefined}
              >
                <svg className="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <rect x="3" y="3" width="7" height="7" strokeWidth="2"/>
                  <rect x="14" y="3" width="7" height="7" strokeWidth="2"/>
                  <rect x="3" y="14" width="7" height="7" strokeWidth="2"/>
                  <rect x="14" y="14" width="7" height="7" strokeWidth="2"/>
                </svg>
                <span>Dashboard</span>
              </button>

              <button
                className={`nav-link ${currentPage === 'borrowing' ? 'active' : ''}`}
                onClick={() => this.handleNavClick('borrowing')}
                aria-current={currentPage === 'borrowing' ? 'page' : undefined}
              >
                <svg className="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeWidth="2"/>
                  <polyline points="14,2 14,8 20,8" strokeWidth="2"/>
                  <line x1="9" y1="15" x2="15" y2="15" strokeWidth="2"/>
                </svg>
                <span>{userRole === 'student' ? 'My Requests' : 'Borrowing Requests'}</span>
              </button>

              {this.hasManagementAccess() && (
                <button
                  className={`nav-link ${currentPage === 'equipment' ? 'active' : ''}`}
                  onClick={() => this.handleNavClick('equipment')}
                  aria-current={currentPage === 'equipment' ? 'page' : undefined}
                >
                  <svg className="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" strokeWidth="2"/>
                    <circle cx="12" cy="12" r="3" strokeWidth="2"/>
                  </svg>
                  <span>Equipment Management</span>
                </button>
              )}
            </div>

            {/* User Info */}
            <div className="nav-user">
              <button 
                className="user-profile-btn"
                onClick={this.toggleUserDropdown}
                aria-haspopup="true"
                aria-expanded={showUserDropdown}
              >
                <div className="user-avatar">
                  {(userInfo?.name || 'U').charAt(0).toUpperCase()}
                </div>
                <div className="user-info">
                  <span className="user-name">{userInfo?.name || 'User'}</span>
                  <span className={this.getRoleBadgeClass()}>
                    {userRole || 'guest'}
                  </span>
                </div>
                <svg 
                  className={`dropdown-arrow ${showUserDropdown ? 'open' : ''}`} 
                  width="12" 
                  height="12" 
                  viewBox="0 0 12 12" 
                  fill="currentColor"
                >
                  <path d="M2 4l4 4 4-4"/>
                </svg>
              </button>

              {/* User Dropdown */}
              {showUserDropdown && (
                <div className="user-dropdown">
                  <div className="dropdown-header">
                    <div className="dropdown-user-info">
                      <p className="dropdown-name">{userInfo?.name || 'User'}</p>
                      <p className="dropdown-email">{userInfo?.email || 'user@example.com'}</p>
                    </div>
                  </div>
                  <div className="dropdown-divider"></div>
                  <button 
                    className="dropdown-item logout-item"
                    onClick={this.handleLogout}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" strokeWidth="2" strokeLinecap="round"/>
                      <polyline points="16 17 21 12 16 7" strokeWidth="2" strokeLinecap="round"/>
                      <line x1="21" y1="12" x2="9" y2="12" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    );
  }
}

export default Navigation;