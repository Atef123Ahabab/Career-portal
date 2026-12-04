import RecruiterWelcomeNote from './RecruiterWelcomeNote';
import React, { useState, useEffect } from "react";
import axios from "axios";

const RecruiterDashboard = ({ employerId }) => {
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState("");
  const [applicants, setApplicants] = useState([]);
  const [filters, setFilters] = useState({ minExp: "", maxExp: "", degreeType: "", minSalary: "" });

  // 1. Fetch all jobs posted by this recruiter
  useEffect(() => {
    if (employerId) {
      axios.get(`http://localhost:1008/api/jobs/employer/${employerId}`)
        .then(res => {
          const jobList = res.data.data || res.data;
          setJobs(jobList);
          if (jobList.length > 0) setSelectedJobId(jobList[0]._id); // Auto-select first job
        })
        .catch(err => console.error("Error fetching jobs:", err));
    }
  }, [employerId]);

  // 2. Fetch applicants for the selected job with filters
  const fetchApplicants = async () => {
    if (!selectedJobId) return;
    try {
      const params = new URLSearchParams();
      if (filters.minExp) params.append("minExp", filters.minExp);
      if (filters.maxExp) params.append("maxExp", filters.maxExp);
      if (filters.degreeType) params.append("degreeType", filters.degreeType);
      if (filters.minSalary) params.append("minSalary", filters.minSalary);

      const res = await axios.get(`http://localhost:1008/api/jobs/${selectedJobId}/applicants?${params.toString()}`);
      setApplicants(res.data.data);
    } catch (error) {
      console.error("Error fetching applicants", error);
    }
  };

  useEffect(() => { fetchApplicants(); }, [selectedJobId, filters]);

  const handleFilterChange = (e) => { setFilters({ ...filters, [e.target.name]: e.target.value }); };

  const handleRemoveApplicant = async (applicationId) => {
    if (!window.confirm('Remove this applicant? They can re-apply later.')) return;
    try {
      const res = await axios.put(`http://localhost:1008/api/jobs/applications/${applicationId}/remove`);
      if (res.data.success) {
        setApplicants(prev => prev.filter(a => a._id !== applicationId));
      } else {
        alert(res.data.message || 'Failed to remove applicant');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to remove applicant');
    }
  };

  return (
    <div>
      {/* Job Selector Dropdown */}
      <div style={{ marginBottom: "20px", background: "#e9f5ec", padding: "15px", borderRadius: "8px", display: "flex", alignItems: "center", gap: "10px" }}>
        <label style={{ fontWeight: "bold" }}>Select a Job to view applicants:</label>
        <select 
          value={selectedJobId} 
          onChange={(e) => setSelectedJobId(e.target.value)}
          style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc", minWidth: "250px" }}
        >
          {jobs.length === 0 && <option value="">No jobs found</option>}
          {jobs.map(job => (
            <option key={job._id} value={job._id}>{job.jobTitle} (ID: {job._id})</option>
          ))}
        </select>
      </div>

      {!selectedJobId ? (
        <p>Please post a job first to see applicants.</p>
      ) : (
        <div style={{ display: "flex", gap: "20px", padding: "20px", background: "#f9f9f9", borderRadius: "8px" }}>
          <div style={{ width: "250px", padding: "20px", background: "#fff", borderRadius: "8px", height: "fit-content", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
            <h3>Filter Candidates</h3>
            <label style={{ display: "block", marginTop: "10px" }}>Min Experience (Years)</label>
            <input type="number" name="minExp" value={filters.minExp} onChange={handleFilterChange} style={{ width: "100%", marginBottom: "10px", padding: "8px", border: "1px solid #ccc" }} />
            <label style={{ display: "block" }}>Max Experience (Years)</label>
            <input type="number" name="maxExp" value={filters.maxExp} onChange={handleFilterChange} style={{ width: "100%", marginBottom: "10px", padding: "8px", border: "1px solid #ccc" }} />
            <label style={{ display: "block" }}>Degree Type</label>
            <select name="degreeType" value={filters.degreeType} onChange={handleFilterChange} style={{ width: "100%", marginBottom: "10px", padding: "8px", border: "1px solid #ccc" }}>
              <option value="">Any</option>
              <option value="Bachelors">Bachelors</option>
              <option value="Masters">Masters</option>
              <option value="PhD">PhD</option>
            </select>
            <label style={{ display: "block" }}>Min Expected Salary ($)</label>
            <input type="number" name="minSalary" value={filters.minSalary} onChange={handleFilterChange} style={{ width: "100%", marginBottom: "10px", padding: "8px", border: "1px solid #ccc" }} />
          </div>

          <div style={{ flex: 1 }}>
            <h2>Applicants ({applicants.length})</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
              {applicants.map(app => (
                <div key={app._id} style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "8px", background: "#fff" }}>
                  <h3 style={{ margin: "0 0 5px 0" }}>{app.applicantName}</h3>
                  <p style={{ margin: "0 0 10px 0", color: "#666", fontSize: "14px" }}>
                    📧 {app.applicantId} | 📱 {app.applicantPhone}
                  </p>
                  <hr style={{ border: "0", borderTop: "1px solid #eee", margin: "10px 0" }} />
                  <p><strong>Experience:</strong> {app.formData.totalExperienceYears} years</p>
                  <p><strong>Degree:</strong> {app.formData.degreeType} in {app.formData.degreeName}</p>
                  <p><strong>Expected Salary:</strong> ${app.formData.expectedSalary}</p>
                  {app.resumeFile && (
                    <a href={`http://localhost:1008/uploads/applications/${app.resumeFile.filePath.split("/").pop()}`} target="_blank" rel="noreferrer" style={{ color: "#007bff", fontWeight: "bold" }}>
                      📄 Download CV
                    </a>
                  )}
                  {app.resumeFile && (
                    <button
                      onClick={() => handleRemoveApplicant(app._id)}
                      style={{ marginLeft: '10px', padding: '6px 12px', background: '#e53935', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              {applicants.length === 0 && <p style={{ color: "#666" }}>No applicants match your criteria yet.</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecruiterDashboard;
