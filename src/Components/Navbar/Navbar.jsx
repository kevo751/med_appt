
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();

  const [showMenu, setShowMenu] = useState(false);

  // Restore the saved theme, or default to light mode.
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('stayhealthy-theme');
      return savedTheme === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  // Apply the theme globally and save the user's preference.
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);

    try {
      localStorage.setItem('stayhealthy-theme', theme);
    } catch {
      console.warn('Unable to save theme preference.');
    }
  }, [theme]);

  // Toggle between light and dark mode.
  const handleThemeToggle = () => {
    setTheme((currentTheme) =>
      currentTheme === 'light' ? 'dark' : 'light'
    );
  };

  const isLoggedIn = !!sessionStorage.getItem('auth-token');
  const email = sessionStorage.getItem('email') || '';
  const username = sessionStorage.getItem('name') || email.split('@')[0];

  const handleLogout = () => {
    sessionStorage.removeItem('auth-token');
    sessionStorage.removeItem('name');
    sessionStorage.removeItem('email');
    sessionStorage.removeItem('phone');
    navigate('/');
    window.location.reload();
  };

  return (
    <div className="navbar">
      <Link to="/" className="logo">StayHealthy</Link>

      <div className="nav-links">
        <Link to="/" className="active">Home</Link>
        <Link to="/booking-consultation">Appointments</Link>
        <Link to="/reviews">Reviews</Link>

        {isLoggedIn ? (
          <>
            <div className="user-menu-container">
              <span
                className="welcome-user"
                style={{ cursor: 'pointer' }}
                onClick={() => setShowMenu(!showMenu)}
              >
                Welcome, {username} ▾
              </span>

              {showMenu && (
                <div className="user-dropdown">
                  <Link
                    to="/profile"
                    onClick={() => setShowMenu(false)}
                  >
                    Your Profile
                  </Link>

                  <Link
                    to="/reports"
                    onClick={() => setShowMenu(false)}
                  >
                    Your Reports
                  </Link>
                </div>
              )}
            </div>

            <button onClick={handleLogout} className="login-btn">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/signup">Sign Up</Link>
            <Link to="/login" className="login-btn">Login</Link>
          </>
        )}

        {/* Light / Dark Mode Toggle */}
        <button
          type="button"
          className="theme-toggle"
          onClick={handleThemeToggle}
          aria-label={
            theme === 'light'
              ? 'Switch to dark mode'
              : 'Switch to light mode'
          }
          aria-pressed={theme === 'dark'}
          title={theme === 'light' ? 'Dark mode' : 'Light mode'}
        >
          <span className="theme-toggle-icon" aria-hidden="true">
            {theme === 'light' ? '☾' : '☀'}
          </span>

          <span className="theme-toggle-label">
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </span>
        </button>
      </div>
    </div>
  );
}

export default Navbar;
