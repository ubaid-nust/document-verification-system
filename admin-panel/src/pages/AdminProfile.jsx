import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import '../styles/Dashboard.css';

const AdminProfile = () => {
  const { user, getProfile, loading } = useAuth();
  const [profileData, setProfileData] = useState(user);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile();
        setProfileData(data);
      } catch (err) {
        console.error('Failed to fetch profile:', err);
      }
    };

    if (!profileData) {
      fetchProfile();
    }
  }, []);

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="page-header">
          <div>
            <h1 className="page-title">Admin Profile</h1>
            <p className="page-subtitle">Your account information</p>
          </div>
        </div>

        {loading ? (
          <div className="loader" style={{ marginTop: '40px' }}></div>
        ) : (
          <div className="card profile-card">
            <div className="profile-header">
              <div className="profile-avatar">👤</div>
              <div className="profile-info">
                <h2>{profileData?.name || 'Admin'}</h2>
                <p className="profile-role">
                  {profileData?.role === 'admin' ? '👑 Administrator' : 'User'}
                </p>
              </div>
            </div>

            <div className="profile-details">
              <div className="detail-row">
                <span className="detail-label">Email Address:</span>
                <span className="detail-value">{profileData?.email || 'N/A'}</span>
              </div>

              <div className="detail-row">
                <span className="detail-label">Full Name:</span>
                <span className="detail-value">{profileData?.name || 'N/A'}</span>
              </div>

              <div className="detail-row">
                <span className="detail-label">Account Status:</span>
                <span className="detail-value">
                  {profileData?.is_active ? (
                    <span style={{ color: 'var(--success-color)' }}>🟢 Active</span>
                  ) : (
                    <span style={{ color: 'var(--error-color)' }}>🔴 Inactive</span>
                  )}
                </span>
              </div>

              <div className="detail-row">
                <span className="detail-label">Account Created:</span>
                <span className="detail-value">{formatDate(profileData?.created_at)}</span>
              </div>

              <div className="detail-row">
                <span className="detail-label">Last Updated:</span>
                <span className="detail-value">{formatDate(profileData?.updated_at)}</span>
              </div>
            </div>

            <div className="profile-actions">
              <button className="btn btn-secondary" disabled>
                Edit Profile
              </button>
              <button className="btn btn-secondary" disabled>
                Change Password
              </button>
            </div>

            <p style={{ fontSize: '12px', color: 'var(--text-grey)', marginTop: '16px' }}>
              💡 Additional profile editing features coming soon...
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminProfile;
