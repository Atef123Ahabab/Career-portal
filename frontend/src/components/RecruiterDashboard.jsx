import React, { useState, useEffect } from "react";
import axios from "axios";

const RecruiterDashboard = ({ employerId }) => {
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchJobs();
  }, [employerId]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:1008/api/jobs/employer/${employerId}`);
      const jobList = res.data.data || res.data;
      setJobs(Array.isArray(jobList) ? jobList : []);
      if (jobList.length > 0) {
        setSelectedJobId(jobList[0]._id);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load jobs.");
    } finally {
      setLoading(false);
    }
  };

  const fetchApplicants = async (jobId) => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:1008/api/jobs/${jobId}/applicants`);
      setApplicants(res.data.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load applicants.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedJobId) {
      fetchApplicants(selectedJobId);
    }
  }, [selectedJobId]);

  const handleStatusChange = async (jobId, newStatus) => {
    try {
      await axios.put(`http://localhost:1008/api/jobs/${jobId}/status`, { status: newStatus });
      fetchJobs();
    } catch (err) {
      alert("Failed to update status. " + (err.response?.data?.message || ""));
    }
  };

  const handleDelete = async (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    try {
      await axios.delete(`http://localhost:1008/api/jobs/${jobId}`);
      setJobs(jobs.filter((j) => j._id !== jobId));
      if (selectedJobId === jobId) setSelectedJobId(null);
    } catch (err) {
      alert("Failed to delete job. " + (err.response?.data?.message || ""));
    }
  };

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
    <div className="recruiter-dashboard" style={{ padding: "20px" }}>
      <h2 style={{ fontSize: "24px", marginBottom: "20px", color: "#333" }}>Manage Job Circulars</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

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
              minWidth: "250px",
              background: "#fff",
              boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
            }}
          >
            <h3 style={{ margin: "0 0 10px 0", fontSize: "18px" }}>{job.jobTitle}</h3>
            <p style={{ margin: "0 0 15px 0", fontSize: "14px" }}>
              Status:{" "}
              <span style={{ color: job.status === "Open" ? "green" : "red", fontWeight: "bold" }}>
                {job.status}
              </span>
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={(e) => { e.stopPropagation(); setSelectedJobId(job._id); }}
                style={{ padding: "5px 10px", border: "1px solid #0a66c2", background: "transparent", color: "#0a66c2", borderRadius: "15px", cursor: "pointer" }}
              >
                View
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); handleStatusChange(job._id, job.status === "Open" ? "On Hold" : "Open"); }}
                style={{ padding: "5px 10px", border: "1px solid #f0ad4e", background: "transparent", color: "#f0ad4e", borderRadius: "15px", cursor: "pointer" }}
              >
                {job.status === "Open" ? "Hold" : "Resume"}
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); handleDelete(job._id); }}
                style={{ padding: "5px 10px", border: "1px solid #dc3545", background: "transparent", color: "#dc3545", borderRadius: "15px", cursor: "pointer" }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedJobId && (
        <div style={{ background: "#fff", padding: "20px", borderRadius: "8px", border: "1px solid #ddd" }}>
          <h3 style={{ fontSize: "20px", marginBottom: "15px" }}>Applicants ({applicants.length})</h3>
          {applicants.length === 0 ? (
            <p>No applicants yet.</p>
          ) : (
            <div style={{ display: "grid", gap: "15px" }}>
              {applicants.map((app) => (
                <div key={app._id} style={{ border: "1px solid #eee", padding: "15px", borderRadius: "6px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h4 style={{ margin: "0 0 5px 0", color: "#0a66c2" }}>{app.email || app.userEmail || app.applicantName}</h4>
                    <p style={{ margin: "0", fontSize: "14px", color: "#555" }}>Phone: {app.phone}</p>
                    <p style={{ margin: "0", fontSize: "14px", color: "#555" }}>Experience: {app.experience} years</p>
                    <p style={{ margin: "0", fontSize: "14px", color: "#555" }}>Degree: {app.degree}</p>
                  </div>
                  <div style={{ display: "flex", gap: "10px" }}>
                    {app.resumeUrl && (
                      <a href={app.resumeUrl} target="_blank" rel="noreferrer" style={{ padding: "8px 15px", border: "1px solid #0a66c2", color: "#0a66c2", borderRadius: "20px", textDecoration: "none", fontWeight: "bold", fontSize: "14px" }}>
                        Download CV
                      </a>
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
