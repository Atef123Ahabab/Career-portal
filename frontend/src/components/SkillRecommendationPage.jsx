import React, { useState } from "react";
import axios from "axios";

const SkillRecommendationPage = ({ userEmail }) => {
  const [role, setRole] = useState("backend developer");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`http://localhost:1008/api/skills/analyze-skills?role=${role}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      setData(res.data.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div style={{ background: "white", padding: "30px", borderRadius: "8px", maxWidth: "800px" }}>
      <h2>Skill Recommendations</h2>
      <p style={{ color: "#666" }}>See which skills you are missing for your target role.</p>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input 
          type="text" 
          value={role} 
          onChange={(e) => setRole(e.target.value)} 
          placeholder="e.g., backend developer"
          style={{ padding: "10px", flex: 1, border: "1px solid #ccc", borderRadius: "5px" }} 
        />
        <button onClick={handleAnalyze} style={{ padding: "10px 20px", background: "#28a745", color: "white", border: "none", borderRadius: "5px" }}>
          {loading ? "Analyzing..." : "Analyze Skills"}
        </button>
      </div>

      {data && (
        <div>
          <div style={{ background: "#e9f5ec", padding: "15px", borderRadius: "8px", marginBottom: "20px" }}>
            <h3>Match Score: {data.matchPercentage}%</h3>
          </div>
          
          <div style={{ display: "flex", gap: "20px" }}>
            <div style={{ flex: 1, background: "#f0f8ff", padding: "15px", borderRadius: "8px" }}>
              <h4 style={{ color: "green" }}>✅ Skills You Have</h4>
              <ul>{data.matchedSkills?.map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
            <div style={{ flex: 1, background: "#fff0f0", padding: "15px", borderRadius: "8px" }}>
              <h4 style={{ color: "red" }}>❌ Skills to Learn</h4>
              <ul>{data.missingSkills?.map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default SkillRecommendationPage;
