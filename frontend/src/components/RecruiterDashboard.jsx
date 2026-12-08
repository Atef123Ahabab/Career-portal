import React, { useState, useEffect } from "react";
import axios from "axios";

const RecruiterDashboard = ({ employerId, activeView }) => {
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 1. Fetch Jobs on load
  useEffect(() => {
    fetchJobs();
  }, [employerId]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:1008/api/jobs/employer/${employerId}`);
      const jobList = res.data.data?.data || res.data.data || res.data;
      const finalJobs = Array.isArray(jobList) ? jobList : [];
      setJobs(finalJobs);
      
      if (finalJobs.length > 0) {
        setSelectedJobId(finalJobs[0]._id);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load jobs.");
    } finally {
      setLoading(false);
    }
  };

  // 2. Fetch Applicants when a job is selected
  useEffect(() => {
    if (selectedJobId) {
      fetchApplicants(selectedJobId);
    }
  }, [selectedJobId]);

  const fetchApplicants = async (jobId) => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:1008/api/jobs/${jobId}/applicants`);
      const appList = res.data.data?.data || res.data.data || res.data;
      setApplicants(Array.isArray(appList) ? appList : []);
    } catch (err) {
      console.error(err);
      setError("Failed to load applicants.");
    } finally {
      setLoading(false);
    }
  };

  // 3. Handle Job Status Change (Hold / Open)
  const handleStatusChange = async (jobId, currentStatus) => {
    const newStatus = currentStatus === "Open" ? "On Hold" : "Open";
    try {
      await axios.put(`http://localhost:1008/api/jobs/${jobId}/status`, { status: newStatus });
      setJobs(jobs.map(j => j._id === jobId ? { ...j, status: newStatus } : j));
    } catch (err) {
      alert("Failed to update status. " + (err.response?.data?.message || ""));
    }
  };

  // 4. Handle Job Delete
  const handleDelete = async (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    try {
      await axios.delete(`http://localhost:1008/api/jobs/${jobId}`);
      const updatedJobs = jobs.filter((j) => j._id !== jobId);
      setJobs(updatedJobs);
      if (selectedJobId === jobId) {
        setSelectedJobId(updatedJobs.length > 0 ? updatedJobs[0]._id : null);
      }
    } catch (err) {
      alert("Failed to delete job. " + (err.response?.data?.message || ""));
    }
  };

  // 5. Handle Applicant Remove
  const handleRemoveApplicant = async (appId) => {
    if (!window.confirm("Remove this applicant?")) return;
    try {
      await axios.put(`http://localhost:1008/api/jobs/applications/${appId}/remove`);
      setApplicants(applicants.filter((a) => a._id !== appId));
    } catch (err) {
      alert("Failed to remove applicant. " + (err.response?.data?.message || ""));
    }
  };

  return (
    <div style={{ padding: "10px" }}>
      {error && <p style={{ color: "red", marginBottom: "15px" }}>{error}</p>}

      {/* DASHBOARD VIEW (Manage Job Circulars) */}
      {activeView === "dashboard" && (
        <>
          <h2 style={{ fontSize: "24px", marginBottom: "20px", color: "#333" }}>Manage Job Circulars</h2>
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", marginBottom: "30px" }}>
            {jobs.map((job) => (
              <div
                key={job._id}
                onClick={() => setSelectedJobId(job._id)}
                style={{
                  border: job._id === selectedJobId ? "2px solid #0a66c2" : "1px solid #ddd",
                  padding: "15px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  minWidth: "280px",
                  background: "#fff",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                }}
              >
                <h3 style={{ margin: "0 0 10px 0", fontSize: "18px", color: "#333" }}>{job.jobTitle}</h3>
                <p style={{ margin: "0 0 15px 0", fontSize: "14px" }}>
                  Status:{" "}
                  <span style={{ color: job.status === "Open" ? "green" : "red", fontWeight: "bold" }}>
                    {job.status}
                  </span>
                </p>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    onClick={(e) => { e.stopPropagation(); /* Just selects, doesn't change view */ setSelectedJobId(job._id); }}
                    style={{ padding: "5px 12px", border: "1px solid #0a66c2", background: "transparent", color: "#0a66c2", borderRadius: "15px", cursor: "pointer", fontWeight: "bold" }}
                  >
                    View
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleStatusChange(job._id, job.status); }}
                    style={{ padding: "5px 12px", border: "1px solid #f0ad4e", background: "transparent", color: "#f0ad4e", borderRadius: "15px", cursor: "pointer", fontWeight: "bold" }}
                  >
                    {job.status === "Open" ? "Hold" : "Resume"}
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(job._id); }}
                    style={{ padding: "5px 12px", border: "1px solid #dc3545", background: "transparent", color: "#dc3545", borderRadius: "15px", cursor: "pointer", fontWeight: "bold" }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: "#fff", padding: "20px", borderRadius: "8px", border: "1px solid #ddd", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
            <h3 style={{ fontSize: "20px", marginBottom: "15px", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>
              Applicants for Selected Job ({applicants.length})
            </h3>
            {applicants.length === 0 ? (
              <p style={{ color: "#666" }}>No applicants yet.</p>
            ) : (
              <div style={{ display: "grid", gap: "15px" }}>
                {applicants.map((app) => (
                  <div key={app._id} style={{ border: "1px solid #eee", padding: "15px", borderRadius: "6px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
                    <div>
                      <h4 style={{ margin: "0 0 5px 0", color: "#0a66c2", fontSize: "16px" }}>{app.email || app.userEmail || app.applicantName}</h4>
                      <p style={{ margin: "0 0 3px 0", fontSize: "14px", color: "#555" }}>Phone: {app.phone}</p>
                      <p style={{ margin: "0 0 3px 0", fontSize: "14px", color: "#555" }}>Experience: {app.experience} years</p>
                      <p style={{ margin: "0", fontSize: "14px", color: "#555" }}>Degree: {app.degree}</p>
                    </div>
                    <div style={{ display: "flex", gap: "10px" }}>
                      {app.resumeUrl ? (
                        <a href={app.resumeUrl.startsWith("http") ? app.resumeUrl : `http://localhost:1008/${app.resumeUrl}`} target="_blank" rel="noreferrer" style={{ padding: "8px 15px", border: "1px solid #0a66c2", color: "#0a66c2", borderRadius: "20px", textDecoration: "none", fontWeight: "bold", fontSize: "14px", display: "inline-flex", alignItems: "center" }}>
                          📄 Download CV
                        </a>
                      ) : (
                        <span style={{ padding: "8px 15px", color: "#999", fontSize: "14px" }}>No CV Attached</span>
                      )}
                      <button
                        onClick={() => handleRemoveApplicant(app._id)}
                        style={{ padding: "8px 15px", background: "#dc3545", color: "white", border: "none", borderRadius: "20px", cursor: "pointer", fontWeight: "bold", fontSize: "14px" }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* VIEW APPLICANTS TAB (Sidebar "View Applicants" link) */}
      {activeView === "applicants" && (
        <div style={{ background: "#fff", padding: "20px", borderRadius: "8px", border: "1px solid #ddd", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
          <h2 style={{ fontSize: "24px", marginBottom: "20px", color: "#333" }}>All Applicants</h2>
          
          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontWeight: "bold", marginRight: "10px" }}>Select Job: </label>
            <select 
              value={selectedJobId || ""} 
              onChange={(e) => setSelectedJobId(e.target.value)}
              style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc", minWidth: "250px" }}
            >
              {jobs.map(j => (
                <option key={j._id} value={j._id}>{j.jobTitle} ({j.status})</option>
              ))}
            </select>
          </div>
          
          {applicants.length === 0 ? (
            <p style={{ color: "#666" }}>No applicants for this job yet.</p>
          ) : (
            <div style={{ display: "grid", gap: "15px" }}>
              {applicants.map((app) => (
                <div key={app._id} style={{ border: "1px solid #eee", padding: "15px", borderRadius: "6px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
                  <div>
                    <h4 style={{ margin: "0 0 5px 0", color: "#0a66c2", fontSize: "16px" }}>{app.email || app.userEmail || app.applicantName}</h4>
                    <p style={{ margin: "0 0 3px 0", fontSize: "14px", color: "#555" }}>Phone: {app.phone}</p>
                    <p style={{ margin: "0 0 3px 0", fontSize: "14px", color: "#555" }}>Experience: {app.experience} years</p>
                    <p style={{ margin: "0", fontSize: "14px", color: "#555" }}>Degree: {app.degree}</p>
                  </div>
                  <div style={{ display: "flex", gap: "10px" }}>
                    {app.resumeUrl ? (
                      <a href={app.resumeUrl.startsWith("http") ? app.resumeUrl : `http://localhost:1008/${app.resumeUrl}`} target="_blank" rel="noreferrer" style={{ padding: "8px 15px", border: "1px solid #0a66c2", color: "#0a66c2", borderRadius: "20px", textDecoration: "none", fontWeight: "bold", fontSize: "14px", display: "inline-flex", alignItems: "center" }}>
                        📄 Download CV
                      </a>
                    ) : (
                      <span style={{ padding: "8px 15px", color: "#999", fontSize: "14px" }}>No CV Attached</span>
                    )}
                    <button
                      onClick={() => handleRemoveApplicant(app._id)}
                      style={{ padding: "8px 15px", background: "#dc3545", color: "white", border: "none", borderRadius: "20px", cursor: "pointer", fontWeight: "bold", fontSize: "14px" }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};

export default RecruiterDashboard;
