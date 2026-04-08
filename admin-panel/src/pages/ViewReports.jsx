import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { adminService } from '../services/api';
import '../styles/Dashboard.css';

const StatusBadge = ({ status }) => {
  const styles = {
    valid: { background: '#eaf7f2', color: '#1a8f6a', label: 'Valid' },
    invalid: { background: '#fdecec', color: '#c62828', label: 'Invalid' },
    pending: { background: '#fff3e0', color: '#e65100', label: 'Pending' },
  };
  const s = styles[status] || styles.pending;
  return (
    <span style={{
      padding: '4px 10px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: 700,
      background: s.background,
      color: s.color,
    }}>
      {s.label}
    </span>
  );
};

const ViewReports = () => {
  const [frames, setFrames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    adminService.getFrames()
      .then(res => setFrames(res.data.frames || []))
      .catch(() => setError('Failed to load reports. Make sure you are logged in as admin.'))
      .finally(() => setLoading(false));
  }, []);

  const formatDate = (iso) => {
    if (!iso) return '—';
    try {
      return new Date(iso).toLocaleString('en-PK', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit',
      });
    } catch { return iso; }
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="page-header">
          <div>
            <h1 className="page-title">Verification Reports</h1>
            <p className="page-subtitle">All document verification records</p>
          </div>
        </div>

        <div className="card">
          {loading && (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-grey)' }}>
              Loading reports…
            </div>
          )}

          {error && (
            <div style={{
              textAlign: 'center', padding: '40px',
              color: '#c62828', background: '#fdecec',
              borderRadius: '8px', margin: '16px',
            }}>
              {error}
            </div>
          )}

          {!loading && !error && frames.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-grey)' }}>
              <p style={{ fontSize: '40px', marginBottom: '12px' }}>📋</p>
              <p>No verification records found yet.</p>
            </div>
          )}

          {!loading && !error && frames.length > 0 && (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
                    {['Document Type', 'User Full Name', 'Passport / Doc Name', 'Status', 'Date'].map(h => (
                      <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: 'var(--text-grey)', whiteSpace: 'nowrap' }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {frames.map((f, i) => {
                    const docName = f.name !== 'Invalid' || f.surname !== 'Invalid'
                      ? `${f.name !== 'Invalid' ? f.name : ''} ${f.surname !== 'Invalid' ? f.surname : ''}`.trim()
                      : '—';
                    return (
                      <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}
                          onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-color)'}
                          onMouseLeave={e => e.currentTarget.style.background = ''}>
                        <td style={{ padding: '12px 16px', fontWeight: 600 }}>{f.doc_type || '—'}</td>
                        <td style={{ padding: '12px 16px' }}>{f.user_name || f.user_email || '—'}</td>
                        <td style={{ padding: '12px 16px', color: 'var(--text-grey)' }}>{docName}</td>
                        <td style={{ padding: '12px 16px' }}><StatusBadge status={f.status} /></td>
                        <td style={{ padding: '12px 16px', color: 'var(--text-grey)', whiteSpace: 'nowrap' }}>{formatDate(f.date)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ViewReports;
