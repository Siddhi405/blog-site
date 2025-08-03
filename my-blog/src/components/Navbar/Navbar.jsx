import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">MyBlog</Link>

        <div className="search-container">
          <input type="text" placeholder="Search articles..." className="search-input" />
          <button className="search-button">
            <i className="fas fa-search">Enter</i>
          </button>
        </div>

        <div className="auth-section">
          {user ? (
            <div className="user-dropdown">
              <span
                className="navbar-username"
                onClick={toggleDropdown}
              >
                Hi, {user.username} 
              </span>
              <Link to="/create" className="create-button" style={{marginLeft :'10px'}}>Create Post</Link>
              {dropdownOpen && (
                <div className="dropdown-menu">
                  <Link to="/profile" className="dropdown-item">Profile</Link>
                  <Link to="/settings" className="dropdown-item"> Settings</Link>
                  <button onClick={handleLogout} className="dropdown-item logout-item"> Logout</button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="login-button">Login</Link>
              <Link to="/register" className="register-button">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
