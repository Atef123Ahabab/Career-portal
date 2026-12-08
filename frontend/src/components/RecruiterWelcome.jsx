import React from "react";

const RecruiterWelcome = ({ user }) => {
  return (
    <div>
      <h2 style={{ fontSize: "24px", marginBottom: "20px", color: "#333" }}>Welcome, Recruiter!</h2>
      
      <div style={{ background: "#fff", padding: "25px", borderRadius: "8px", border: "1px solid #e0e0e0", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
        <h3 style={{ display: "flex", alignItems: "center", gap: "10px", color: "#0a66c2", marginBottom: "15px", fontSize: "20px" }}>
          <span>📋</span> Recruiter Quick Guide
        </h3>
        
        <p style={{ color: "#555", marginBottom: "20px", fontSize: "15px" }}>
          Welcome to your dashboard! Here is how to navigate the portal:
        </p>

        <ul style={{ listStyleType: "disc", paddingLeft: "20px", lineHeight: "1.8", color: "#444" }}>
          <li><strong>My Profile:</strong> Update your company information, website, and contact details.</li>
          <li><strong>Manage Job Circulars:</strong> View, Hold, Resume, or Delete your posted jobs.</li>
          <li><strong>Post a Job:</strong> Create a new job listing to find the perfect candidate.</li>
          <li><strong>View Applicants:</strong> Review candidate profiles, download their CVs, and remove them if necessary.</li>
          <li><strong>Subscription:</strong> Manage your billing and upgrade your recruitment plan.</li>
        </ul>

        <div style={{ marginTop: "25px", padding: "15px", background: "#f0f7ff", borderLeft: "4px solid #0a66c2", borderRadius: "4px" }}>
          <p style={{ margin: 0, fontStyle: "italic", color: "#333" }}>
            <strong>Tip:</strong> Make sure your job descriptions are detailed to attract the best talent!
          </p>
        </div>
      </div>
    </div>
  );
};

export default RecruiterWelcome;
