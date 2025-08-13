import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <div className="logo">
        <h2>SkyLink</h2>
      </div>
      <div className="navLinks">
        <ul>
          <li><NavLink to="/" className={({isActive}) => isActive ? 'active' : ''}>Home</NavLink></li>
          
          {currentUser ? (
            // Logged in user navigation order: Home, Flights, My Bookings, Destinations, About, Contact
            <>
              <li><NavLink to="/flights" className={({isActive}) => isActive ? 'active' : ''}>Flights</NavLink></li>
              <li><NavLink to="/my-bookings" className={({isActive}) => isActive ? 'active' : ''}>My Bookings</NavLink></li>
              <li><NavLink to="/destinations" className={({isActive}) => isActive ? 'active' : ''}>Destinations</NavLink></li>
              <li><NavLink to="/about" className={({isActive}) => isActive ? 'active' : ''}>About</NavLink></li>
              <li><NavLink to="/contact" className={({isActive}) => isActive ? 'active' : ''}>Contact</NavLink></li>
              <li><NavLink to="/profile" className={({isActive}) => isActive ? 'active' : ''}>Profile</NavLink></li>
              {/* Only show admin link if user has admin role */}
              {(currentUser.role === 'admin' || currentUser.isAdmin) && (
                <li><NavLink to="/admin" className={({isActive}) => isActive ? 'active' : ''}>Admin</NavLink></li>
              )}
            </>
          ) : (
            // Non-logged in user navigation: Home, About, Contact
            <>
              <li><NavLink to="/about" className={({isActive}) => isActive ? 'active' : ''}>About</NavLink></li>
              <li><NavLink to="/contact" className={({isActive}) => isActive ? 'active' : ''}>Contact</NavLink></li>
            </>
          )}
        </ul>
      </div>
      <div className="navActions">
        {currentUser ? (
          <div className="userMenu">
            <span className="userName">Welcome, {currentUser.name}</span>
            <button className="logoutBtn" onClick={logout}>Logout</button>
          </div>
        ) : (
          <div className="authButtons">
            <button className="loginBtn" onClick={() => navigate('/login')}>Login</button>
            <button className="signupBtn" onClick={() => navigate('/login')}>Sign Up</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;