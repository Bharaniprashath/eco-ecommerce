import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ShoppingCart, User, LogOut, Leaf } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ cartCount = 0 }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <Leaf className="logo-icon" />
          <span>EcoBazaarX</span>
        </Link>
        <div className="nav-links">
          <Link to="/products" className="nav-link">Shop</Link>
          {user ? (
            <>
              <Link to="/cart" className="nav-link cart-link">
                <ShoppingCart className="icon" />
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </Link>
              <span className="welcome-text">Hi, {user.username}</span>
              <button onClick={handleLogout} className="logout-btn">
                <LogOut className="icon" size={18} /> Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="login-btn">
              <User className="icon" /> Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
