import React, { useState } from "react";
import ApplyForm from "./ApplyForm";
import RecruiterDashboard from "./RecruiterDashboard";

const TestDashboard = () => {
  const [activeTab, setActiveTab] = useState("applicant");
  const [jobId, setJobId] = useState("6ad3c4cd8ef5228f8d449b11");
  const [jdFile, setJdFile] = useState(null);
  const [uploadMsg, setUploadMsg] = useState("");

  const handleJdUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setJdFile(file);
      setUploadMsg(`✅ JD Selected: ${file.name}`);
    }
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>🚀 Resume & Job Portal - Live Test</h1>
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginBottom: "30px" }}>
        <button onClick={() => setActiveTab("applicant")}
          style={{ padding: "10px 20px", fontSize: "16px", background: activeTab === "applicant" ? "#007bff" : "#ccc", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
          👤 Job Seeker (Apply)
        </button>
        <button onClick={() => setActiveTab("recruiter")}
          style={{ padding: "10px 20px", fontSize: "16px", background: activeTab === "recruiter" ? "#28a745" : "#ccc", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
          🏢 Recruiter (View Applicants)
        </button>
      </div>

      <div style={{ background: "#f4f4f4", padding: "15px", borderRadius: "8px", marginBottom: "20px", textAlign: "center" }}>
        <label><strong>Target Job ID for Testing:</strong> </label>
        <input type="text" value={jobId} onChange={(e) => setJobId(e.target.value)} style={{ padding: "8px", width: "300px", marginLeft: "10px", borderRadius: "4px", border: "1px solid #ccc" }} />
      </div>

      {activeTab === "recruiter" && (
        <div style={{ background: "#e9f5ec", padding: "20px", borderRadius: "8px", marginBottom: "20px", textAlign: "center" }}>
          <h3>Upload Job Description (Demo)</h3>
          <input type="file" onChange={handleJdUpload} accept=".pdf,.png,.jpeg,.jpg" />
          {uploadMsg && <p style={{ color: "green", fontWeight: "bold" }}>{uploadMsg}</p>}
        </div>
      )}

      <div style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "20px", background: "#fafafa" }}>
        {activeTab === "applicant" ? (
          <ApplyForm jobId={jobId} userEmail="candidate@gmail.com" userPhone="01712345678" />
        ) : (
          <RecruiterDashboard jobId={jobId} />
        )}
      </div>
    </div>
  );
};
export default TestDashboard;