import React, { useEffect, useState } from "react";
import axios from "axios";

const MyApplicationsPage = ({ userEmail }) => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:1008/api/jobs/user/${userEmail}`)
      .then(res => { setApps(res.data.data || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [userEmail]);

  if (loading) return <p>Loading applications...</p>;

  return (
    <div style={{ background: "white", padding: "30px", borderRadius: "8px" }}>
      <h2>My Applications</h2>
      {apps.length === 0 ? (
        <p style={{ color: "#666" }}>You haven't applied to any jobs yet.</p>
      ) : (
        <div style={{ display: "grid", gap: "15px" }}>
          {apps.map(app => (
            <div key={app._id} style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "8px", display: "flex", justifyContent: "space-between" }}>
              <div>
                <h3 style={{ margin: "0 0 5px 0" }}>{app.jobId?.jobTitle || "Job Application"}</h3>
                <p style={{ margin: 0, color: "#666" }}>Applied on: {new Date(app.appliedAt || app.createdAt).toLocaleDateString()}</p>
              </div>
              <span style={{ padding: "5px 10px", background: "#e0f7fa", color: "#006064", borderRadius: "20px", height: "fit-content" }}>
                {app.status || "Applied"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default MyApplicationsPage;
