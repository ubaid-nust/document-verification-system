import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Sidebar.css';

const Sidebar = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">VerifyID</h2>
        <p className="sidebar-subtitle">Admin Panel</p>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">
          <Link to="/dashboard" className="nav-link">
            <span className="nav-icon">📊</span>
            <span className="nav-text">Dashboard</span>
          </Link>
          
          <Link to="/users" className="nav-link">
            <span className="nav-icon">👥</span>
            <span className="nav-text">View Users</span>
          </Link>
          
          <Link to="/reports" className="nav-link">
            <span className="nav-icon">📋</span>
            <span className="nav-text">View Reports</span>
          </Link>
          
          <Link to="/profile" className="nav-link">
            <span className="nav-icon">👤</span>
            <span className="nav-text">Admin Profile</span>
          </Link>
        </div>

        <div className="nav-section nav-bottom">
          <button onClick={handleLogout} className="nav-link logout-btn">
            <span className="nav-icon">🚪</span>
            <span className="nav-text">Log Out</span>
          </button>
        </div>
      </nav>

      <div className="sidebar-footer">
        <p className="user-name">{user?.name || 'Admin'}</p>
        <p className="user-role">{user?.role === 'admin' ? '👑 Administrator' : 'User'}</p>
      </div>
    </aside>
  );
};

export default Sidebar;
