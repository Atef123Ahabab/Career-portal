import React from 'react';

const RecruiterWelcomeNote = () => {
  return (
    <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px', marginTop: '20px', border: '1px solid #ddd', maxWidth: '800px' }}>
      <h3 style={{ marginTop: 0, color: '#0056b3' }}>🏢 Recruiter Quick Guide</h3>
      <p>Welcome to your employer dashboard. Manage your hiring process here:</p>
      <ul style={{ lineHeight: '1.6', color: '#333' }}>
        <li><strong>Post a Job:</strong> Create a new job listing. It will immediately appear on the Job Seeker board.</li>
        <li><strong>View Applicants:</strong> Select a job you posted to see who applied. You can view their resumes and details here.</li>
        <li><strong>Manage Applicants:</strong> You can download their CVs, and use the "Remove" button to archive them from your current view.</li>
        <li><strong>Subscription:</strong> Check your current plan and billing status.</li>
      </ul>
      <p><em>Tip: Keep your job descriptions detailed to attract the best candidates.</em></p>
    </div>
  );
};

export default RecruiterWelcomeNote;
