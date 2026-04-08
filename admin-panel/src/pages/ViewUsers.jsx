import React from 'react';
import Sidebar from '../components/Sidebar';
import '../styles/Dashboard.css';

const ViewUsers = () => {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="page-header">
          <div>
            <h1 className="page-title">View Users</h1>
            <p className="page-subtitle">Manage all registered users</p>
          </div>
        </div>

        <div className="card">
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <p style={{ fontSize: '48px', marginBottom: '16px' }}>📋</p>
            <h3 style={{ marginBottom: '8px' }}>Users List</h3>
            <p style={{ color: 'var(--text-grey)' }}>
              This page will display a list of all registered users in the system.
            </p>
            <p style={{ color: 'var(--text-grey)', marginTop: '16px', fontSize: '12px' }}>
              💡 This feature is coming soon...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewUsers;
