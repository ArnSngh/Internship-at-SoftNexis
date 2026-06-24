import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">🛍️ MERN Products</Link>
      </div>
      <div className="navbar-links">
        <Link to="/">All Products</Link>

        {user ? (
          <>
            <Link to="/add" className="btn btn-success nav-btn">+ Add Product</Link>
            <span className="nav-user">{user.email || 'User'}</span>
            <button className="btn btn-secondary nav-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login"    className="nav-link">Login</Link>
            <Link to="/register" className="btn btn-primary nav-btn">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
