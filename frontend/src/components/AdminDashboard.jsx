import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = ({ setCurrentView }) => {
  const [flags, setFlags] = useState([]);
  const [logs, setLogs] = useState([]);
  const [activeTab, setActiveTab] = useState('fraud');

  useEffect(() => {
    if (activeTab === 'fraud') {
      axios.get('http://localhost:1008/api/admin/flags')
        .then(res => setFlags(res.data.data || res.data || []))
        .catch(err => console.error("Error fetching flags", err));
    } else if (activeTab === 'audit') {
      axios.get('http://localhost:1008/api/audit-logs')
        .then(res => setLogs(res.data.data || res.data || []))
        .catch(err => console.error("Error fetching logs", err));
    }
  }, [activeTab]);

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
      <h2 style={{ fontSize: '28px', marginBottom: '20px' }}>Admin Control Center</h2>
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button 
          onClick={() => setActiveTab('fraud')}
          style={{ padding: '10px 20px', background: activeTab === 'fraud' ? '#0056b3' : '#e2e8f0', color: activeTab === 'fraud' ? 'white' : 'black', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
          🚩 Fraud Management
        </button>
        <button 
          onClick={() => setActiveTab('audit')}
          style={{ padding: '10px 20px', background: activeTab === 'audit' ? '#0056b3' : '#e2e8f0', color: activeTab === 'audit' ? 'white' : 'black', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
          📋 Audit Logs
        </button>
      </div>

      {activeTab === 'fraud' && (
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
          <h3>Flagged Job Postings</h3>
          {flags.filter(f => f.targetType === 'job' || f.type === 'job').length === 0 ? (
            <p style={{ background: '#d1fae5', padding: '15px', borderRadius: '5px', color: '#065f46' }}>No jobs are currently flagged.</p>
          ) : (
            flags.filter(f => f.targetType === 'job' || f.type === 'job').map(f => (
              <div key={f._id} style={{ border: '1px solid #eee', padding: '10px', marginBottom: '10px' }}>
                <strong>ID: {f.jobId || f.targetId}</strong> - Reason: {f.reason}
              </div>
            ))
          )}

          <h3 style={{ marginTop: '30px' }}>Flagged Users</h3>
          {flags.filter(f => f.targetType === 'user' || f.type === 'user').length === 0 ? (
            <p style={{ background: '#d1fae5', padding: '15px', borderRadius: '5px', color: '#065f46' }}>No users are currently flagged.</p>
          ) : (
            flags.filter(f => f.targetType === 'user' || f.type === 'user').map(f => (
              <div key={f._id} style={{ border: '1px solid #eee', padding: '10px', marginBottom: '10px' }}>
                <strong>ID: {f.userId || f.targetId}</strong> - Reason: {f.reason}
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'audit' && (
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
          <h3>System Audit Logs</h3>
          {logs.length === 0 ? (
            <p>No logs found.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {logs.map(log => (
                <li key={log._id} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>
                  <span style={{ color: '#666', fontSize: '12px' }}>{new Date(log.createdAt).toLocaleString()}</span><br/>
                  <strong>{log.action}</strong> by {log.userId}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
