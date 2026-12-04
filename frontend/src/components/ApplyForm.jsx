import React, { useState } from "react";
import axios from "axios";

const ApplyForm = ({ jobId, userEmail, userPhone }) => {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "", totalExperienceYears: "", degreeType: "Bachelors", degreeName: "", expectedSalary: ""
  });
  const [message, setMessage] = useState("");

  const handleDrag = (e) => {
    e.preventDefault(); e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault(); e.stopPropagation(); setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]);
  };

  const handleChange = (e) => { if (e.target.files && e.target.files[0]) setFile(e.target.files[0]); };
  const handleInput = (e) => { setFormData({ ...formData, [e.target.name]: e.target.value }); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    if (file) data.append("cv", file);
    
    // Auto-fill email and phone from logged-in user
    data.append("email", userEmail);
    data.append("phone", userPhone);
    Object.keys(formData).forEach(key => data.append(key, formData[key]));

    try {
      await axios.post(`http://localhost:1008/api/jobs/${jobId}/apply`, data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setMessage("✅ Application submitted successfully!");
    } catch (err) {
      setMessage("❌ Error submitting application.");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "30px", background: "#fff", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
      <h2>Apply for Job</h2>
      <p style={{ color: "#666", marginBottom: "20px" }}>Applying as: <strong>{userEmail}</strong> | {userPhone}</p>
      
      {message && <p style={{ color: message.includes("✅") ? "green" : "red", padding: "10px", background: message.includes("✅") ? "#e9f5ec" : "#fce8e8", borderRadius: "5px" }}>{message}</p>}
      
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input type="text" name="fullName" placeholder="Full Name" onChange={handleInput} required style={{ padding: "10px" }} />

        <div onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}
          style={{ border: dragActive ? "2px dashed #007bff" : "2px dashed #ccc", padding: "40px", textAlign: "center", borderRadius: "8px", background: dragActive ? "#f0f8ff" : "#fafafa" }}>
          <input type="file" id="cv-upload" onChange={handleChange} accept=".pdf,.doc,.docx" style={{ display: "none" }} />
          <label htmlFor="cv-upload" style={{ cursor: "pointer", color: "#007bff", fontWeight: "bold" }}>
            {file ? `Selected: ${file.name}` : "Drag & Drop your CV here, or click to browse"}
          </label>
        </div>

        <input type="number" name="totalExperienceYears" placeholder="Total Years of Experience" onChange={handleInput} required style={{ padding: "10px" }} />
        <select name="degreeType" onChange={handleInput} style={{ padding: "10px" }}>
          <option value="Bachelors">Bachelors</option>
          <option value="Masters">Masters</option>
          <option value="PhD">PhD</option>
        </select>
        <input type="text" name="degreeName" placeholder="Degree Name (e.g., BSc in CSE)" onChange={handleInput} required style={{ padding: "10px" }} />
        <input type="number" name="expectedSalary" placeholder="Expected Salary (USD)" onChange={handleInput} required style={{ padding: "10px" }} />

        <button type="submit" style={{ padding: "12px", background: "#007bff", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>
          Submit Application
        </button>
      </form>
    </div>
  );
};
export default ApplyForm;