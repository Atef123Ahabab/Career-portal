import React, { useState } from "react";
import axios from "axios";

const ResumePage = ({ userEmail }) => {
  const [file, setFile] = useState(null);
  const [parsedData, setParsedData] = useState(null);
  const [message, setMessage] = useState("");

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return setMessage("Please select a file.");
    
    const data = new FormData();
    data.append("resume", file);
    data.append("userId", userEmail);
    data.append("email", userEmail);
    data.append("fullName", "User Name");

    try {
      const res = await axios.post("http://localhost:1008/api/resumes/upload", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setMessage("✅ Resume uploaded and parsed successfully!");
      setParsedData(res.data.data);
    } catch (err) {
      setMessage("❌ Error uploading resume.");
      console.error(err);
    }
  };

  return (
    <div style={{ background: "white", padding: "30px", borderRadius: "8px", maxWidth: "800px" }}>
      <h2>My Resume</h2>
      <p style={{ color: "#666" }}>Upload your resume to extract skills and experience.</p>
      
      {message && <p style={{ padding: "10px", background: message.includes("✅") ? "#e9f5ec" : "#fce8e8", color: message.includes("✅") ? "green" : "red" }}>{message}</p>}

      <form onSubmit={handleUpload} style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} accept=".pdf,.doc,.docx" />
        <button type="submit" style={{ padding: "10px 20px", background: "#007bff", color: "white", border: "none", borderRadius: "5px" }}>Upload & Parse</button>
      </form>

      {parsedData && (
        <div style={{ background: "#f9f9f9", padding: "20px", borderRadius: "8px" }}>
          <h3>Parsed Data:</h3>
          <p><strong>Skills Found:</strong> {parsedData.skills?.join(", ") || "None"}</p>
          <p><strong>Experience:</strong> {parsedData.experience?.length || 0} entries found.</p>
        </div>
      )}
    </div>
  );
};
export default ResumePage;
