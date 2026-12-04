import React, { useState, useEffect } from "react";
import axios from "axios";

const JobBoard = ({ onApply }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch real jobs from your database
    axios.get("http://localhost:1008/api/jobs")
      .then(res => {
        setJobs(res.data.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading jobs...</p>;

  return (
    <div>
      <h2>Available Jobs</h2>
      <p style={{ color: "#666", marginBottom: "20px" }}>Find your next opportunity and apply with just a few clicks.</p>
      
      <div style={{ display: "grid", gap: "15px" }}>
        {jobs.map(job => (
          <div key={job._id} style={{ background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h3 style={{ margin: "0 0 5px 0" }}>{job.jobTitle}</h3>
              <p style={{ margin: 0, color: "#666" }}>{job.location} • {job.jobType} • {job.salary?.min ? `$${job.salary.min} - $${job.salary.max}` : "Salary N/A"}</p>
            </div>
            <button 
              onClick={() => onApply(job._id)}
              style={{ padding: "10px 20px", background: "#007bff", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}
            >
              Apply Now
            </button>
          </div>
        ))}
        {jobs.length === 0 && <p>No jobs found in the database.</p>}
      </div>
    </div>
  );
};
export default JobBoard;