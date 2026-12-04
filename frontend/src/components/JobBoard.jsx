import React, { useEffect, useState } from "react";
import axios from "axios";

const JobBoard = ({ onApply }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alertMsg, setAlertMsg] = useState("");

  useEffect(() => {
    axios.get("http://localhost:1008/api/jobs")
      .then(res => { setJobs(res.data.data || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);

  const handleApplyClick = (job) => {
    if (job.status === "On Hold" || job.status === "Closed") {
      setAlertMsg("⚠️ This job is currently not accepting applications. The recruiter has paused hiring. Best of luck next time!");
    } else {
      onApply(job._id);
    }
  };

  if (loading) return <p>Loading jobs...</p>;

  return (
    <div>
      {alertMsg && (
        <div style={{ background: "#fff3cd", color: "#856404", padding: "15px", borderRadius: "8px", marginBottom: "20px", display: "flex", justifyContent: "space-between" }}>
          <span>{alertMsg}</span>
          <button onClick={() => setAlertMsg("")} style={{ background: "transparent", border: "none", fontWeight: "bold", cursor: "pointer", color: "#856404" }}>✕</button>
        </div>
      )}
      <h2>Available Jobs</h2>
      <div style={{ display: "grid", gap: "15px" }}>
        {jobs.map(job => (
          <div key={job._id} style={{ background: "white", padding: "20px", borderRadius: "8px", border: "1px solid #ddd" }}>
            <h3>{job.jobTitle}</h3>
            <p>{job.companyName || "Company"} - {job.location || "Location"}</p>
            <p style={{ color: (job.status === "On Hold" || job.status === "Closed") ? "red" : "green", fontWeight: "bold", fontSize: "12px" }}>
              Status: {job.status || "Open"}
            </p>
            <button onClick={() => handleApplyClick(job)} className="btn-primary" style={{ marginTop: "10px", background: (job.status === "On Hold" || job.status === "Closed") ? "#6c757d" : "#0a66c2" }}>
              {(job.status === "On Hold" || job.status === "Closed") ? "Not Available" : "Apply Now"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobBoard;
