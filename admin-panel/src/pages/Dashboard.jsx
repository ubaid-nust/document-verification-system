import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { adminService } from '../services/api';
import '../styles/Dashboard.css';

const StatCard = ({ icon, value, label, color }) => (
  <div className="card stat-card">
    <div className="stat-icon">{icon}</div>
    <div className="stat-content">
      <h3 className="stat-value" style={{ color: color || 'inherit' }}>
        {value ?? '—'}
      </h3>
      <p className="stat-label">{label}</p>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    adminService.getStats()
      .then(res => setStats(res.data))
      .catch(() => { /* silently fail — show dashes */ });
  }, []);

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="page-header">
          <div>
            <h1 className="page-title">Dashboard</h1>
            <p className="page-subtitle">Welcome to DVS Admin Panel</p>
          </div>
        </div>

        <div className="dashboard-grid">
          <StatCard icon="📄" value={stats?.total_verifications} label="Total Verifications" />
          <StatCard icon="✅" value={stats?.verified} label="Verified" color="#1a8f6a" />
          <StatCard icon="❌" value={stats?.failed} label="Failed" color="#c62828" />
          <StatCard icon="👥" value={stats?.total_users} label="Total Users" />
        </div>

        <div className="card" style={{ marginTop: '32px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>
            Quick Start
          </h2>
          <ul style={{ marginLeft: '20px', color: 'var(--text-grey)' }}>
            <li style={{ marginBottom: '8px' }}>View and manage all registered users</li>
            <li style={{ marginBottom: '8px' }}>Review document verification reports</li>
            <li style={{ marginBottom: '8px' }}>Manage your admin profile and settings</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
