import React, { useState, useEffect } from "react";
import axios from "axios";

const RecruiterDashboard = ({ employerId }) => {
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:1008/api/jobs/employer/${employerId}`)
      .then(res => {
        const list = res.data.data || [];
        setJobs(list);
        if (list.length > 0) setSelectedJobId(list[0]._id);
        setLoadingJobs(false);
      })
      .catch(err => { console.error(err); setLoadingJobs(false); });
  }, [employerId]);

  useEffect(() => {
    if (!selectedJobId) return;
    axios.get(`http://localhost:1008/api/jobs/${selectedJobId}/applicants`)
      .then(res => setApplicants(res.data.data || []))
      .catch(err => console.error(err));
  }, [selectedJobId, msg]);

  const handleToggleStatus = async (jobId, currentStatus) => {
    const newStatus = currentStatus === "On Hold" ? "Open" : "On Hold";
    try {
      await axios.put(`http://localhost:1008/api/jobs/${jobId}/status`, { status: newStatus, employerId });
      setMsg(`Job status updated to ${newStatus}`);
      setJobs(jobs.map(j => j._id === jobId ? { ...j, status: newStatus } : j));
    } catch (err) { setMsg("Failed to update job status."); }
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job? This will also remove it from all seekers.")) return;
    try {
      await axios.delete(`http://localhost:1008/api/jobs/${jobId}`);
      setMsg("Job deleted successfully.");
      setJobs(jobs.filter(j => j._id !== jobId));
      if (selectedJobId === jobId) setSelectedJobId(null);
    } catch (err) { setMsg("Failed to delete job."); }
  };

  const handleRemoveApplicant = async (appId) => {
    try {
      await axios.put(`http://localhost:1008/api/jobs/applications/${appId}/remove`);
      setMsg("Applicant removed from this role.");
    } catch (err) { console.error(err); }
  };

  if (loadingJobs) return <p>Loading your dashboard...</p>;

  return (
    <div>
      {msg && <div style={{ background: "#d1e7dd", color: "#0f5132", padding: "10px", borderRadius: "5px", marginBottom: "15px" }}>{msg}</div>}
      <h2>Manage Job Circulars</h2>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" }}>
        {jobs.map(job => (
          <div key={job._id} style={{ border: selectedJobId === job._id ? "2px solid #0a66c2" : "1px solid #ccc", padding: "15px", borderRadius: "8px", minWidth: "280px", background: "white" }}>
            <h3 style={{ margin: "0 0 5px 0", fontSize: "16px" }}>{job.jobTitle}</h3>
            <p style={{ margin: "0 0 10px 0", fontSize: "12px", color: job.status === "On Hold" ? "red" : "green" }}>
              Status: <b>{job.status || "Open"}</b>
            </p>
            <div style={{ display: "flex", gap: "5px" }}>
              <button onClick={() => setSelectedJobId(job._id)} className="btn-outline" style={{ padding: "5px 10px", fontSize: "12px" }}>View</button>
              <button onClick={() => handleToggleStatus(job._id, job.status)} className="btn-outline" style={{ padding: "5px 10px", fontSize: "12px", borderColor: "#f59e0b", color: "#f59e0b" }}>
                {job.status === "On Hold" ? "Resume" : "Hold"}
              </button>
              <button onClick={() => handleDeleteJob(job._id)} className="btn-outline" style={{ padding: "5px 10px", fontSize: "12px", borderColor: "red", color: "red" }}>Delete</button>
            </div>
          </div>
        ))}
        {jobs.length === 0 && <p>You haven't posted any jobs yet.</p>}
      </div>

      {selectedJobId && (
        <>
          <h2>Applicants ({applicants.length})</h2>
          {applicants.length === 0 ? <p>No applicants yet.</p> : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "15px" }}>
              {applicants.map(app => (
                <div key={app._id} style={{ background: "white", padding: "20px", borderRadius: "8px", border: "1px solid #ddd", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <p style={{ margin: 0, fontSize: "16px", fontWeight: "bold", color: "#0a66c2" }}>{app.userEmail || "Unknown Email"}</p>
                  <p style={{ margin: 0, fontSize: "14px", color: "#555" }}><b>Phone:</b> {app.phone || "N/A"}</p>
                  <p style={{ margin: 0, fontSize: "14px", color: "#555" }}><b>Experience:</b> {app.experience || "N/A"}</p>
                  <p style={{ margin: 0, fontSize: "14px", color: "#555" }}><b>Degree:</b> {app.degree || "N/A"}</p>
                  <p style={{ margin: 0, fontSize: "14px", color: "#555" }}><b>Expected Salary:</b> {app.expectedSalary || "N/A"}</p>
                  
                  <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                    {app.resumeUrl ? (
                      <a 
                        href={app.resumeUrl.startsWith('http') ? app.resumeUrl : `http://localhost:1008/${app.resumeUrl}`} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="btn-outline" 
                        style={{ padding: "8px 15px", fontSize: "14px", textDecoration: "none", flex: 1, textAlign: "center" }}
                      >
                        📄 Download CV
                      </a>
                    ) : (
                      <span style={{ padding: "8px 15px", fontSize: "14px", flex: 1, textAlign: "center", color: "#999", border: "1px solid #ddd", borderRadius: "20px" }}>
                        No CV Uploaded
                      </span>
                    )}
                    <button onClick={() => handleRemoveApplicant(app._id)} className="btn-primary" style={{ padding: "8px 15px", fontSize: "14px", background: "#dc3545", flex: 1 }}>
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default RecruiterDashboard;
