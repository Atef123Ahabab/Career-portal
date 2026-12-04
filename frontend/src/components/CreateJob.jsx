import React, { useState } from "react";
import axios from "axios";

const CreateJob = ({ employerId, onJobCreated }) => {
  const [formData, setFormData] = useState({
    jobTitle: "", description: "", location: "", jobType: "Full-Time", minSalary: "", maxSalary: ""
  });
  const [jdFile, setJdFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleDrag = (e) => {
    e.preventDefault(); e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault(); e.stopPropagation(); setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) setJdFile(e.dataTransfer.files[0]);
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) setJdFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("employerId", employerId);
    data.append("jobTitle", formData.jobTitle);
    data.append("description", formData.description);
    data.append("location", formData.location);
    data.append("jobType", formData.jobType);
    data.append("salary", JSON.stringify({ min: Number(formData.minSalary), max: Number(formData.maxSalary), currency: "USD" }));
    
    // THIS IS THE FIX: Send as an array so the backend is happy
    data.append("requiredSkills[]", "JavaScript");
    data.append("status", "Open");
    
    if (jdFile) data.append("jdFile", jdFile);

    try {
      await axios.post("http://localhost:1008/api/jobs/create", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setMessage("✅ Job posted successfully!");
      setTimeout(onJobCreated, 1500);
    } catch (err) {
      console.error(err.response?.data || err);
      setMessage("❌ Error creating job. Check backend.");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "30px", background: "#fff", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
      <h2>Post a New Job</h2>
      {message && <p style={{ padding: "10px", background: message.includes("✅") ? "#e9f5ec" : "#fce8e8", borderRadius: "5px", color: message.includes("✅") ? "green" : "red" }}>{message}</p>}
      
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input type="text" name="jobTitle" placeholder="Job Title (e.g., Senior Developer)" onChange={handleChange} required style={{ padding: "10px" }} />
        <textarea name="description" placeholder="Job Description Text" onChange={handleChange} required rows="3" style={{ padding: "10px" }} />
        <input type="text" name="location" placeholder="Location (e.g., Remote, Dhaka)" onChange={handleChange} required style={{ padding: "10px" }} />
        <select name="jobType" onChange={handleChange} style={{ padding: "10px" }}>
          <option value="Full-Time">Full-Time</option>
          <option value="Part-Time">Part-Time</option>
          <option value="Contract">Contract</option>
          <option value="Internship">Internship</option>
        </select>
        <div style={{ display: "flex", gap: "10px" }}>
          <input type="number" name="minSalary" placeholder="Min Salary" onChange={handleChange} required style={{ padding: "10px", width: "100%" }} />
          <input type="number" name="maxSalary" placeholder="Max Salary" onChange={handleChange} required style={{ padding: "10px", width: "100%" }} />
        </div>

        <div onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}
          style={{ border: dragActive ? "2px dashed #28a745" : "2px dashed #ccc", padding: "30px", textAlign: "center", borderRadius: "8px", background: dragActive ? "#e9f5ec" : "#fafafa" }}>
          <input type="file" id="jd-upload" onChange={handleFileChange} accept=".pdf,.png,.jpeg,.jpg,.tex" style={{ display: "none" }} />
          <label htmlFor="jd-upload" style={{ cursor: "pointer", color: "#28a745", fontWeight: "bold" }}>
            {jdFile ? "📄 Selected JD: " + jdFile.name : "Drag & Drop Job Description (PDF, PNG, TEX) here, or click to browse"}
          </label>
        </div>

        <button type="submit" style={{ padding: "12px", background: "#28a745", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>
          Publish Job
        </button>
      </form>
    </div>
  );
};
export default CreateJob;
