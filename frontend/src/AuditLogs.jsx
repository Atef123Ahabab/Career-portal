import React, { useEffect, useState } from "react";
import axios from "axios";

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:1008/api/audit-logs")
      .then(res => { setLogs(res.data.data || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);

  if (loading) return <p>Loading audit logs...</p>;

  return (
    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
      <thead>
        <tr style={{ background: "#f4f4f4", textAlign: "left" }}>
          <th style={{ padding: "10px", border: "1px solid #ddd" }}>Action</th>
          <th style={{ padding: "10px", border: "1px solid #ddd" }}>Endpoint</th>
          <th style={{ padding: "10px", border: "1px solid #ddd" }}>Status</th>
          <th style={{ padding: "10px", border: "1px solid #ddd" }}>Time</th>
        </tr>
      </thead>
      <tbody>
        {logs.map((log, i) => (
          <tr key={i}>
            <td style={{ padding: "10px", border: "1px solid #ddd" }}>{log.actionType || log.method}</td>
            <td style={{ padding: "10px", border: "1px solid #ddd" }}>{log.endpoint}</td>
            <td style={{ padding: "10px", border: "1px solid #ddd", color: log.success ? "green" : "red" }}>
              {log.success ? "Success" : "Failed"}
            </td>
            <td style={{ padding: "10px", border: "1px solid #ddd" }}>{new Date(log.timestamp).toLocaleString()}</td>
          </tr>
        ))}
        {logs.length === 0 && (
          <tr>
            <td colSpan="4" style={{ padding: "20px", textAlign: "center", color: "#666" }}>No audit logs found.</td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default AuditLogs;