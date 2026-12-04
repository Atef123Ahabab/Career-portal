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

  if (!user) {
    
  if (user && user.role === "admin") {
    return <AdminDashboard />;
  }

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
            <button type="submit" style={{ padding: "12px", background: "#007bff", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>Login / Register</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "Arial, sans-serif", display: "flex", minHeight: "100vh", background: "#f4f6f8" }}>
      <div style={{ width: "250px", background: "#1e293b", color: "white", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <h2 style={{ color: "#38bdf8", marginBottom: "20px" }}>Career Portal</h2>
        <p style={{ fontSize: "12px", color: "#94a3b8", marginBottom: "20px" }}>Logged in as: <br/><strong style={{color: "white"}}>{user.email}</strong> <br/>Role: {user.role.toUpperCase()}</p>

        {user.role === "jobseeker" && (
          <>
            <button onClick={() => setCurrentView("dashboard")} style={{ padding: "10px", textAlign: "left", background: currentView === "dashboard" ? "#334155" : "transparent", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>🏠 Dashboard</button>
            <button onClick={() => setCurrentView("profile")} style={{ padding: "10px", textAlign: "left", background: currentView === "profile" ? "#334155" : "transparent", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>👤 My Profile</button>
            <button onClick={() => setCurrentView("jobs")} style={{ padding: "10px", textAlign: "left", background: currentView === "jobs" ? "#334155" : "transparent", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>🔍 Find Jobs</button>
            <button onClick={() => setCurrentView("resume")} style={{ padding: "10px", textAlign: "left", background: currentView === "resume" ? "#334155" : "transparent", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>📄 My Resume</button>
            <button onClick={() => setCurrentView("skills")} style={{ padding: "10px", textAlign: "left", background: currentView === "skills" ? "#334155" : "transparent", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>🎯 Skill Recommendations</button>
            <button onClick={() => setCurrentView("applications")} style={{ padding: "10px", textAlign: "left", background: currentView === "applications" ? "#334155" : "transparent", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>📋 My Applications</button>
          </>
        )}

        {user.role === "recruiter" && (
          <>
            <button onClick={() => setCurrentView("dashboard")} style={{ padding: "10px", textAlign: "left", background: currentView === "dashboard" ? "#334155" : "transparent", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>🏠 Dashboard</button>
            <button onClick={() => setCurrentView("profile")} style={{ padding: "10px", textAlign: "left", background: currentView === "profile" ? "#334155" : "transparent", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>👤 My Profile</button>
            <button onClick={() => setCurrentView("create_job")} style={{ padding: "10px", textAlign: "left", background: currentView === "create_job" ? "#334155" : "transparent", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>➕ Post a Job</button>
            <button onClick={() => setCurrentView("applicants")} style={{ padding: "10px", textAlign: "left", background: currentView === "applicants" ? "#334155" : "transparent", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>👥 View Applicants</button>
            <button onClick={() => setCurrentView("subscription")} style={{ padding: "10px", textAlign: "left", background: currentView === "subscription" ? "#334155" : "transparent", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>💳 Subscription</button>
          </>
        )}

        {user.role === "admin" && (
          <>
            <button onClick={() => setCurrentView("profile")} style={{ padding: "10px", textAlign: "left", background: currentView === "profile" ? "#334155" : "transparent", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>👤 My Profile</button>
            <button onClick={() => setCurrentView("fraud")} style={{ padding: "10px", textAlign: "left", background: currentView === "fraud" ? "#334155" : "transparent", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>🚩 Fraud Management</button>
            <button onClick={() => setCurrentView("audit")} style={{ padding: "10px", textAlign: "left", background: currentView === "audit" ? "#334155" : "transparent", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>📋 Audit Logs</button>
          </>
        )}

        <div style={{ marginTop: "auto" }}>
          <button onClick={() => { setUser(null); setCurrentView("dashboard"); }} style={{ padding: "10px", width: "100%", background: "#dc3545", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>Logout</button>
        </div>
      </div>

      <div style={{ flex: 1, padding: "40px", overflowY: "auto" }}>
        {user.role === "jobseeker" && currentView === "dashboard" && (<div><h2>Welcome, Job Seeker!</h2>
<SeekerWelcomeNote /></div>)}
        {user.role === "jobseeker" && currentView === "profile" && (<ProfilePage userEmail={user.email} role={user.role} />)}
        {user.role === "jobseeker" && currentView === "jobs" && (<JobBoard onApply={(jobId) => { setSelectedJobId(jobId); setCurrentView("apply"); }} />)}
        {user.role === "jobseeker" && currentView === "apply" && (<div><button onClick={() => setCurrentView("jobs")} style={{ marginBottom: "20px", cursor: "pointer" }}>← Back to Jobs</button><ApplyForm jobId={selectedJobId} userEmail={user.email} userPhone={user.phone} /></div>)}
        {user.role === "jobseeker" && currentView === "resume" && <ResumePage userEmail={user.email} />}
        {user.role === "jobseeker" && currentView === "skills" && <SkillRecommendationPage userEmail={user.email} />}
        {user.role === "jobseeker" && currentView === "applications" && <MyApplicationsPage userEmail={user.email} />}

        {user.role === "recruiter" && currentView === "dashboard" && (<div><h2>Welcome, Recruiter!</h2></div>)}
        {user.role === "recruiter" && currentView === "profile" && (<ProfilePage userEmail={user.email} role={user.role} />)}
        {user.role === "recruiter" && currentView === "create_job" && (<CreateJob employerId={user.email} onJobCreated={() => setCurrentView("applicants")} />)}
        {user.role === "recruiter" && currentView === "applicants" && (<RecruiterDashboard employerId={user.email} />)}
        {user.role === "recruiter" && currentView === "subscription" && <SubscriptionPage userEmail={user.email} />}

        {user.role === "admin" && currentView === "profile" && (<ProfilePage userEmail={user.email} role={user.role} />)}
        {user.role === "admin" && currentView === "fraud" && (<div style={{ background: "white", padding: "30px", borderRadius: "8px" }}><FraudPage /></div>)}
        {user.role === "admin" && currentView === "audit" && (<div style={{ background: "white", padding: "30px", borderRadius: "8px" }}><AuditLogs /></div>)}
      </div>
    </div>
  );
}
export default App;
