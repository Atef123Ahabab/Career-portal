import AdminDashboard from './components/AdminDashboard';
import SeekerWelcomeNote from './components/SeekerWelcomeNote';
import "./App.css";
import React, { useState } from "react";
import JobBoard from "./components/JobBoard";
import RecruiterDashboard from "./components/RecruiterDashboard";
import ApplyForm from "./components/ApplyForm";
import CreateJob from "./components/CreateJob";
import ResumePage from "./components/ResumePage";
import SkillRecommendationPage from "./components/SkillRecommendationPage";
import MyApplicationsPage from "./components/MyApplicationsPage";
import SubscriptionPage from "./components/SubscriptionPage";
import ProfilePage from "./components/ProfilePage";
import AuditLogs from "./AuditLogs";
import FraudPage from "./FraudPage";

function App() {
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState("dashboard");
  const [selectedJobId, setSelectedJobId] = useState(null);

  // 1. LOGIN SCREEN
  if (!user) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#f0f2f5" }}>
        <div style={{ background: "white", padding: "40px", borderRadius: "10px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", textAlign: "center" }}>
          <h1 style={{ marginBottom: "20px" }}>Welcome to Career Portal</h1>
          <p style={{ marginBottom: "20px", color: "#666" }}>Enter your details to continue</p>
          <form onSubmit={(e) => {
            e.preventDefault();
            localStorage.setItem('token', 'demo-token-123');
            setUser({ email: e.target.email.value, phone: e.target.phone.value, role: e.target.role.value });
            setCurrentView("dashboard");
          }} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <select name="role" style={{ padding: "12px", borderRadius: "5px", border: "1px solid #ccc", width: "300px" }}>
              <option value="jobseeker">👤 Job Seeker</option>
              <option value="recruiter">🏢 Recruiter</option>
              <option value="admin">🛡️ Admin</option>
            </select>
            <input type="email" name="email" placeholder="Gmail Address" required style={{ padding: "12px", borderRadius: "5px", border: "1px solid #ccc", width: "300px" }} />
            <input type="tel" name="phone" placeholder="Phone Number" required style={{ padding: "12px", borderRadius: "5px", border: "1px solid #ccc", width: "300px" }} />
            <button type="submit" style={{ padding: "12px", background: "#0a66c2", color: "white", border: "none", borderRadius: "20px", cursor: "pointer", fontWeight: "bold" }}>Login / Register</button>
          </form>
        </div>
      </div>
    );
  }

  // 2. ADMIN ISOLATED VIEW
  if (user && user.role === "admin") {
    return (
      <div className="app-container">
        <div className="sidebar">
          <h2>Admin Portal</h2>
          <p style={{ fontSize: "14px", color: "#666", marginBottom: "20px", padding: "0 20px" }}>
            Logged in as:<br/><strong>{user.email}</strong><br/>Role: ADMIN
          </p>
          <button 
            onClick={() => setCurrentView('profile')} 
            className={currentView === 'profile' ? 'active' : ''}
          >
            👤 My Profile
          </button>
          <button 
            onClick={() => setCurrentView('fraud')} 
            className={currentView === 'fraud' ? 'active' : ''}
          >
            🚩 Fraud Management
          </button>
          <button 
            onClick={() => setCurrentView('audit')} 
            className={currentView === 'audit' ? 'active' : ''}
          >
            📋 Audit Logs
          </button>
          <div style={{ marginTop: 'auto', padding: '20px' }}>
            <button onClick={() => setUser(null)} className="btn-primary" style={{ width: "100%", background: "#ef4444" }}>Logout</button>
          </div>
        </div>
        <div className="main-content">
          {currentView === 'profile' && <ProfilePage userEmail={user.email} role={user.role} />}
          {currentView === 'fraud' && <div className="card"><FraudPage /></div>}
          {currentView === 'audit' && <div className="card"><AuditLogs /></div>}
          {currentView === 'dashboard' && <h2>Welcome, Admin!</h2>}
        </div>
      </div>
    );
  }

  // 3. SEEKER / RECRUITER VIEW
  return (
    <div className="app-container">
      <div className="sidebar">
        <h2>Career Portal</h2>
        <p style={{ fontSize: "14px", color: "#666", marginBottom: "20px", padding: "0 20px" }}>
          Logged in as:<br/><strong>{user.email}</strong><br/>Role: {user.role.toUpperCase()}
        </p>

        {user.role === "jobseeker" && (
          <>
            <button onClick={() => setCurrentView("dashboard")} className={currentView === "dashboard" ? "active" : ""}>🏠 Dashboard</button>
            <button onClick={() => setCurrentView("profile")} className={currentView === "profile" ? "active" : ""}>👤 My Profile</button>
            <button onClick={() => setCurrentView("jobs")} className={currentView === "jobs" ? "active" : ""}>🔍 Find Jobs</button>
            <button onClick={() => setCurrentView("resume")} className={currentView === "resume" ? "active" : ""}>📄 My Resume</button>
            <button onClick={() => setCurrentView("skills")} className={currentView === "skills" ? "active" : ""}>🎯 Skill Recommendations</button>
            <button onClick={() => setCurrentView("applications")} className={currentView === "applications" ? "active" : ""}>📋 My Applications</button>
          </>
        )}

        {user.role === "recruiter" && (
          <>
            <button onClick={() => setCurrentView("dashboard")} className={currentView === "dashboard" ? "active" : ""}>🏠 Dashboard</button>
            <button onClick={() => setCurrentView("profile")} className={currentView === "profile" ? "active" : ""}>👤 My Profile</button>
            <button onClick={() => setCurrentView("create_job")} className={currentView === "create_job" ? "active" : ""}>➕ Post a Job</button>
            <button onClick={() => setCurrentView("applicants")} className={currentView === "applicants" ? "active" : ""}>👥 View Applicants</button>
            <button onClick={() => setCurrentView("subscription")} className={currentView === "subscription" ? "active" : ""}>💳 Subscription</button>
          </>
        )}

        <div style={{ marginTop: "auto", padding: "20px" }}>
          <button onClick={() => { setUser(null); setCurrentView("dashboard"); }} className="btn-primary" style={{ width: "100%", background: "#dc3545" }}>Logout</button>
        </div>
      </div>

      <div className="main-content">
        {user.role === "jobseeker" && currentView === "dashboard" && (<div><h2>Welcome, Job Seeker!</h2><SeekerWelcomeNote /></div>)}
        {user.role === "jobseeker" && currentView === "profile" && (<ProfilePage userEmail={user.email} role={user.role} />)}
        {user.role === "jobseeker" && currentView === "jobs" && (<JobBoard onApply={(jobId) => { setSelectedJobId(jobId); setCurrentView("apply"); }} />)}
        {user.role === "jobseeker" && currentView === "apply" && (<div><button onClick={() => setCurrentView("jobs")} className="btn-outline" style={{ marginBottom: "20px" }}>← Back to Jobs</button><ApplyForm jobId={selectedJobId} userEmail={user.email} userPhone={user.phone} /></div>)}
        {user.role === "jobseeker" && currentView === "resume" && <ResumePage userEmail={user.email} />}
        {user.role === "jobseeker" && currentView === "skills" && <SkillRecommendationPage userEmail={user.email} />}
        {user.role === "jobseeker" && currentView === "applications" && <MyApplicationsPage userEmail={user.email} />}

        {user.role === "recruiter" && currentView === "dashboard" && (<div><h2>Welcome, Recruiter!</h2></div>)}
        {user.role === "recruiter" && currentView === "profile" && (<ProfilePage userEmail={user.email} role={user.role} />)}
        {user.role === "recruiter" && currentView === "create_job" && (<CreateJob employerId={user.email} onJobCreated={() => setCurrentView("applicants")} />)}
        {user.role === "recruiter" && currentView === "applicants" && (<RecruiterDashboard employerId={user.email} />)}
        {user.role === "recruiter" && currentView === "subscription" && <SubscriptionPage userEmail={user.email} />}
      </div>
    </div>
  );
}

export default App;