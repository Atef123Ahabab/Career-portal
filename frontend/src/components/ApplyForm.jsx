import React, { useState } from 'react';
import axios from 'axios';

const ApplyForm = ({ jobId, userEmail, userPhone }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: userPhone || '',
    experience: '',
    degree: 'Bachelors',
    expectedSalary: '',
    resume: null
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);
  
  // Drag and drop state
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFormData({ ...formData, resume: e.dataTransfer.files[0] });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    const data = new FormData();
    data.append('userEmail', userEmail);
    data.append('fullName', formData.fullName);
    data.append('phone', formData.phone);
    data.append('experience', formData.experience);
    data.append('degree', formData.degree);
    data.append('expectedSalary', formData.expectedSalary);
    
    if (formData.resume) {
      data.append('resume', formData.resume);
    }

    try {
      await axios.put(`http://localhost:1008/api/jobs/${jobId}/apply`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setStatus({ type: 'success', message: 'Application submitted successfully!' });
      setTimeout(() => { window.location.reload(); }, 1500);
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Error submitting.';
      setStatus({ type: 'error', message: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      <h2 style={{ marginBottom: '10px' }}>Apply for Job</h2>
      <p style={{ color: '#666', marginBottom: '20px' }}>Applying as: <strong>{userEmail}</strong> | {userPhone}</p>

      {status.message && (
        <div style={{ padding: '10px', marginBottom: '15px', borderRadius: '5px', background: status.type === 'error' ? '#ffebee' : '#e8f5e9', color: status.type === 'error' ? '#c62828' : '#2e7d32' }}>
          {status.type === 'error' ? '❌ ' : '✅ '} {status.message}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input type="text" placeholder="Full Name" required value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }} />
        <input type="tel" placeholder="Phone" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }} />
        
        {/* DRAG AND DROP BOX (Matched to Recruiter Style) */}
        <div 
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          style={{ 
            padding: '30px 20px', 
            border: isDragging ? '2px dashed #0a66c2' : '2px dashed #ccc', 
            textAlign: 'center', 
            borderRadius: '8px', 
            color: isDragging ? '#0a66c2' : '#666', 
            background: isDragging ? '#f0f7ff' : '#fafafa',
            transition: 'all 0.2s ease',
            cursor: 'pointer'
          }}
          onClick={() => document.getElementById('cv-upload').click()}
        >
          {formData.resume ? (
            <div>
              <span style={{ fontSize: '24px', display: 'block', marginBottom: '10px' }}>📄</span>
              <span style={{ color: '#0a66c2', fontWeight: 'bold' }}>Selected: {formData.resume.name}</span>
            </div>
          ) : (
            <div>
              <span style={{ fontSize: '24px', display: 'block', marginBottom: '10px' }}>📁</span>
              <span style={{ fontWeight: 'bold', color: '#0a66c2' }}>Drag & Drop CV here, or click to browse</span>
              <br/>
              <span style={{ fontSize: '12px', marginTop: '5px', display: 'block' }}>(PDF, DOCX, or image files)</span>
            </div>
          )}
          <input 
            type="file" 
            accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
            onChange={(e) => setFormData({ ...formData, resume: e.target.files[0] })} 
            style={{ display: 'none' }} 
            id="cv-upload" 
          />
        </div>

        <input type="number" placeholder="Years of Experience" required value={formData.experience} onChange={(e) => setFormData({...formData, experience: e.target.value})} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }} />
        
        <select value={formData.degree} onChange={(e) => setFormData({...formData, degree: e.target.value})} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}>
          <option value="Bachelors">Bachelors</option>
          <option value="Masters">Masters</option>
          <option value="PhD">PhD</option>
        </select>

        <input type="number" placeholder="Expected Salary" required value={formData.expectedSalary} onChange={(e) => setFormData({...formData, expectedSalary: e.target.value})} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }} />

        <button type="submit" disabled={loading} style={{ padding: '12px', background: loading ? '#aaa' : '#0a66c2', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', cursor: loading ? 'not-allowed' : 'pointer', fontWeight: 'bold' }}>
          {loading ? 'Submitting...' : 'Submit Application'}
        </button>
      </form>
    </div>
  );
};

export default ApplyForm;
