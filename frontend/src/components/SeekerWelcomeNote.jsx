import React from 'react';

const SeekerWelcomeNote = () => {
  return (
    <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px', marginTop: '20px', border: '1px solid #ddd', maxWidth: '800px' }}>
      <h3 style={{ marginTop: 0, color: '#0056b3' }}>📋 Job Seeker Quick Guide</h3>
      <p>Welcome to your dashboard! Here is how to navigate the portal:</p>
      <ul style={{ lineHeight: '1.6', color: '#333' }}>
        <li><strong>My Profile:</strong> Update your personal information, skills, and contact details.</li>
        <li><strong>Find Jobs:</strong> Browse available positions. Use filters to find the perfect match.</li>
        <li><strong>My Resume:</strong> Upload your latest CV. This is what recruiters will download when you apply.</li>
        <li><strong>Skill Recommendations:</strong> Check out what skills you need based on your desired roles.</li>
        <li><strong>My Applications:</strong> Track the status of your job applications (Applied, Shortlisted, Rejected, etc.).</li>
      </ul>
      <p><em>Tip: Make sure your Resume is uploaded before applying to any job!</em></p>
    </div>
  );
};

export default SeekerWelcomeNote;
