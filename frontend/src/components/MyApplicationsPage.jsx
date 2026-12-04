import React, { useEffect, useState } from "react";
import axios from "axios";

const MyApplicationsPage = ({ userEmail }) => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userEmail) return;
    axios.get(`http://localhost:1008/api/jobs/user/${userEmail}`)
      .then(res => {
        // Correctly parse the { success, data } wrapper
        setApps(res.data.data || []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Applications fetch error:", err);
        setLoading(false);
      });
  }, [userEmail]);

  if (loading) return <p>Loading your applications...</p>;

  return (
    <div style={{ background: "white", padding: "30px", borderRadius: "8px" }}>
      <h2 style={{ color: "#0a66c2" }}>My Applications</h2>
      {apps.length === 0 ? (
        <p>You haven't applied to any jobs yet.</p>
      ) : (
        <div style={{ display: "grid", gap: "15px", marginTop: "20px" }}>
          {apps.map(app => (
            <div key={app._id} style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "8px" }}>
              <h3 style={{ margin: "0 0 10px 0" }}>{app.jobTitle || "Job Title"}</h3>
              <p style={{ color: "#666", fontSize: "14px", margin: "0 0 10px 0" }}>
                Applied on: {new Date(app.createdAt).toLocaleDateString()}
              </p>
              <span style={{ 
                background: app.status === "Accepted" ? "#d1e7dd" : app.status === "Rejected" ? "#f8d7da" : "#fff3cd", 
                color: app.status === "Accepted" ? "#0f5132" : app.status === "Rejected" ? "#842029" : "#856404",
                padding: "5px 10px", borderRadius: "15px", fontSize: "12px", fontWeight: "bold" 
              }}>
                Status: {app.status || "Under Review"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyApplicationsPage;
