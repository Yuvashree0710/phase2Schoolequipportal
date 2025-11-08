import React, { useState, useEffect } from 'react';
import './styles/App.css';
import ForgotPassword from './components/ForgotPassword/ForgotPassword';
import SignUp from './components/SignUp/SignUp';
import Dashboard from './components/Dashboard/Dashboard';
import rootReducer from './reducers/rootReducer';
import { handleForgotPasswordClick, handleCloseForgotPassword } from './components/ForgotPassword/action';
import { handleSignUpClick, handleCloseSignUp } from './components/SignUp/action';
import { authService } from './services';

function App() {
  // State for managing modals (ForgotPassword, SignUp)
  const [state, dispatch] = React.useReducer(rootReducer, { 
    ForgotPassword: { showForgotPassword: false },
    signUp: { showSignUp: false }
  });
  
  // State for authentication
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // Check if user is already logged in when app starts
  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setIsLoading(false);
  }, []);

  // Handle login form submission
  const handleLogin = async (event) => {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    const formData = new FormData(event.target);
    const username = formData.get('username');
    const password = formData.get('password');
    const role = formData.get('role');

    try {
      const loggedInUser = await authService.login(username, password, role);
      setUser(loggedInUser);
      console.log('Login successful:', loggedInUser);
    } catch (error) {
      console.error('Login error:', error);
      setError(typeof error === 'string' ? error : 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle logout
  const handleLogout = () => {
    authService.logout();
    setUser(null);
    setError('');
  };

  // Show loading screen
  if (isLoading) {
    return (
      <div className="App">
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <h2>Loading...</h2>
        </div>
      </div>
    );
  }

  // Show dashboard if user is logged in
  if (user) {
    return (
      <div className="App">
        <Dashboard user={user} onLogout={handleLogout} />
      </div>
    );
  }

  // Show login form if user is not logged in
  return (
    <div className="login-page">
      <div className="login-background">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      
      <div className="login-container">
        <div className="login-card">
          {/* Logo and Header */}
          <div className="login-header">
            <div className="login-logo">
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="8" y="15" width="44" height="36" rx="4" stroke="url(#gradient)" strokeWidth="3" fill="none"/>
                <path d="M15 22h30M15 30h30M15 38h22" stroke="url(#gradient)" strokeWidth="3" strokeLinecap="round"/>
                <circle cx="40" cy="40" r="4" fill="url(#gradient)"/>
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#667eea"/>
                    <stop offset="100%" stopColor="#764ba2"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <h1 className="login-title">Welcome Back</h1>
            <p className="login-subtitle">ABC School Equipment Lending Portal</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="error-message">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                <line x1="12" y1="8" x2="12" y2="12" strokeWidth="2" strokeLinecap="round"/>
                <line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label htmlFor="username">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="12" cy="7" r="4" strokeWidth="2"/>
                </svg>
                Username
              </label>
              <input 
                type="text" 
                id="username"
                placeholder="Enter your username" 
                name="username" 
                autoComplete="username"
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" strokeWidth="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" strokeWidth="2"/>
                </svg>
                Password
              </label>
              <input 
                type="password" 
                id="password"
                placeholder="Enter your password" 
                name="password" 
                autoComplete="current-password"
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="role">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeWidth="2"/>
                  <circle cx="9" cy="7" r="4" strokeWidth="2"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeWidth="2"/>
                </svg>
                Role
              </label>
              <select name="role" id="role" required>
                <option value="">Choose your role...</option>
                <option value="student">🎓 Student</option>
                <option value="staff">👨‍🏫 Staff</option>
                <option value="admin">👑 Admin</option>
              </select>
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" name="remember" />
                <span className="checkmark"></span>
                Remember me
              </label>
              <a href="#" className="forgot-link" onClick={handleForgotPasswordClick(dispatch)}>
                Forgot password?
              </a>
            </div>

            <button type="submit" className="login-btn" disabled={isLoading}>
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  Signing In...
                </>
              ) : (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" strokeWidth="2"/>
                    <polyline points="10 17 15 12 10 7" strokeWidth="2"/>
                    <line x1="15" y1="12" x2="3" y2="12" strokeWidth="2"/>
                  </svg>
                  Sign In
                </>
              )}
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="login-footer">
            <p>Don't have an account? <a href="#" onClick={handleSignUpClick(dispatch)} className="signup-link">Sign up</a></p>
          </div>

          {/* Demo Credentials */}
          <div className="demo-credentials">
            <p className="demo-title">Demo Credentials</p>
            <div className="demo-list">
              <div className="demo-item">
                <span className="demo-role">Student:</span> student / password
              </div>
              <div className="demo-item">
                <span className="demo-role">Staff:</span> staff / password
              </div>
              <div className="demo-item">
                <span className="demo-role">Admin:</span> admin / password
              </div>
            </div>
          </div>
        </div>
      </div>

      {state.ForgotPassword.showForgotPassword && (
        <ForgotPassword onClose={handleCloseForgotPassword(dispatch)} />
      )}
      
      {state.signUp.showSignUp && (
        <SignUp onClose={handleCloseSignUp(dispatch)} />
      )}
    </div>
  );
}

export default App;