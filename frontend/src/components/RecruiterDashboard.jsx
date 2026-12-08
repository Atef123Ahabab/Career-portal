import React, { useState, useEffect } from "react";
import axios from "axios";

const RecruiterDashboard = ({ employerId, activeView = "dashboard" }) => {
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState(activeView);

  const [searchResults, setSearchResults] = useState([]);
  const [filters, setFilters] = useState({
    jobId: "", degree: "Any", experience: "", expectedSalary: "", keyword: ""
  });
  const [searching, setSearching] = useState(false);

  useEffect(() => { setActiveTab(activeView); }, [activeView]);
  useEffect(() => { fetchJobs(); }, [employerId]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:1008/api/jobs/employer/" + employerId);
      const jobList = res.data.data?.data || res.data.data || res.data;
      const finalJobs = Array.isArray(jobList) ? jobList : [];
      setJobs(finalJobs);
      if (finalJobs.length > 0 && !selectedJobId) setSelectedJobId(finalJobs[0]._id);
    } catch (err) { setError("Failed to load jobs."); }
    finally { setLoading(false); }
  };

  useEffect(() => {
    if (selectedJobId && activeTab === "applicants") fetchApplicants(selectedJobId);
  }, [selectedJobId, activeTab]);

  const fetchApplicants = async (jobId) => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:1008/api/jobs/" + jobId + "/applicants");
      const appList = res.data.data?.data || res.data.data || res.data;
      setApplicants(Array.isArray(appList) ? appList : []);
    } catch (err) { setError("Failed to load applicants."); }
    finally { setLoading(false); }
  };

  // Live search — fires automatically when filters change
  useEffect(() => {
    if (activeTab !== "search") return;
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const params = new URLSearchParams();
        if (filters.jobId && filters.jobId !== "") params.append("jobId", filters.jobId);
        if (filters.keyword) params.append("keyword", filters.keyword);
        if (filters.degree && filters.degree !== "Any") params.append("degree", filters.degree);
        if (filters.experience) params.append("experience", filters.experience);
        if (filters.expectedSalary) params.append("expectedSalary", filters.expectedSalary);
        const url = "http://localhost:1008/api/jobs/search/candidates" + (params.toString() ? "?" + params.toString() : "");
        const res = await axios.get(url);
        const results = res.data.data || res.data || [];
        setSearchResults(Array.isArray(results) ? results : []);
      } catch (err) {
        console.error("Search error:", err);
      } finally {
        setSearching(false);
      }
    }, 300); // 300ms debounce
    return () => clearTimeout(timer);
  }, [filters, activeTab]);

  const handleStatusChange = async (jobId, currentStatus) => {
    const newStatus = currentStatus === "Open" ? "On Hold" : "Open";
    try {
      await axios.put("http://localhost:1008/api/jobs/" + jobId + "/status", { status: newStatus });
      setJobs(jobs.map(j => j._id === jobId ? { ...j, status: newStatus } : j));
    } catch (err) { alert("Failed to update status."); }
  };

  const handleDelete = async (jobId) => {
    if (!window.confirm("Delete this job?")) return;
    try {
      await axios.delete("http://localhost:1008/api/jobs/" + jobId);
      const u = jobs.filter(j => j._id !== jobId);
      setJobs(u);
      if (selectedJobId === jobId) setSelectedJobId(u.length > 0 ? u[0]._id : null);
    } catch (err) { alert("Failed to delete."); }
  };

  const handleRemoveApplicant = async (appId) => {
    if (!window.confirm("Remove this applicant?")) return;
    try {
      await axios.put("http://localhost:1008/api/jobs/applications/" + appId + "/remove");
      setApplicants(applicants.filter(a => a._id !== appId));
    } catch (err) { alert("Failed to remove."); }
  };

  const cvHref = (url) => {
    if (!url || url === "No CV Attached") return null;
    if (url.startsWith("http")) return url;
    return "http://localhost:1008/" + url.replace(/^\/+/, "");
  };

  const tabStyle = (tab) => ({
    background: "none", border: "none", fontSize: "16px",
    fontWeight: activeTab === tab ? "bold" : "normal",
    color: activeTab === tab ? "#0a66c2" : "#666",
    cursor: "pointer",
    borderBottom: activeTab === tab ? "2px solid #0a66c2" : "none",
    paddingBottom: "5px"
  });

  return (
    <div style={{ padding: "10px" }}>
      <div style={{ display: "flex", gap: "20px", borderBottom: "1px solid #e0e0e0", marginBottom: "20px", paddingBottom: "10px" }}>
        <button onClick={() => setActiveTab("dashboard")} style={tabStyle("dashboard")}>Manage Job Circulars</button>
        <button onClick={() => setActiveTab("applicants")} style={tabStyle("applicants")}>View Applicants</button>
        <button onClick={() => setActiveTab("search")} style={tabStyle("search")}>🔍 Search Candidates</button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {activeTab === "dashboard" && (
        <>
          <h2 style={{ fontSize: "24px", marginBottom: "20px" }}>Manage Job Circulars</h2>
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", marginBottom: "30px" }}>
            {jobs.map(job => (
              <div key={job._id} onClick={() => setSelectedJobId(job._id)} style={{ border: job._id === selectedJobId ? "2px solid #0a66c2" : "1px solid #ddd", padding: "15px", borderRadius: "8px", cursor: "pointer", minWidth: "280px", background: "#fff" }}>
                <h3 style={{ margin: "0 0 10px 0", fontSize: "18px" }}>{job.jobTitle}</h3>
                <p style={{ margin: "0 0 15px 0", fontSize: "14px" }}>Status: <span style={{ color: job.status === "Open" ? "green" : "red", fontWeight: "bold" }}>{job.status}</span></p>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button onClick={e => { e.stopPropagation(); setSelectedJobId(job._id); }} style={{ padding: "5px 12px", border: "1px solid #0a66c2", background: "transparent", color: "#0a66c2", borderRadius: "15px", cursor: "pointer", fontWeight: "bold" }}>View</button>
                  <button onClick={e => { e.stopPropagation(); handleStatusChange(job._id, job.status); }} style={{ padding: "5px 12px", border: "1px solid #f0ad4e", background: "transparent", color: "#f0ad4e", borderRadius: "15px", cursor: "pointer", fontWeight: "bold" }}>{job.status === "Open" ? "Hold" : "Resume"}</button>
                  <button onClick={e => { e.stopPropagation(); handleDelete(job._id); }} style={{ padding: "5px 12px", border: "1px solid #dc3545", background: "transparent", color: "#dc3545", borderRadius: "15px", cursor: "pointer", fontWeight: "bold" }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === "applicants" && (
        <div style={{ background: "#fff", padding: "20px", borderRadius: "8px", border: "1px solid #ddd" }}>
          <h2 style={{ fontSize: "24px", marginBottom: "20px" }}>All Applicants</h2>
          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontWeight: "bold", marginRight: "10px" }}>Select Job: </label>
            <select value={selectedJobId || ""} onChange={e => setSelectedJobId(e.target.value)} style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc", minWidth: "250px" }}>
              {jobs.map(j => <option key={j._id} value={j._id}>{j.jobTitle} ({j.status})</option>)}
            </select>
          </div>
          {loading ? <p>Loading...</p> : applicants.length === 0 ? <p style={{ color: "#666" }}>No applicants yet.</p> : (
            <div style={{ display: "grid", gap: "15px" }}>
              {applicants.map(app => {
                const href = cvHref(app.resumeUrl);
                return (
                  <div key={app._id} style={{ border: "1px solid #eee", padding: "15px", borderRadius: "6px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
                    <div>
                      <h4 style={{ margin: "0 0 5px 0", color: "#0a66c2" }}>{app.email || app.userEmail}</h4>
                      <p style={{ margin: "0 0 3px 0", fontSize: "14px" }}>Phone: {app.phone}</p>
                      <p style={{ margin: "0 0 3px 0", fontSize: "14px" }}>Experience: {app.experience} years</p>
                      <p style={{ margin: "0", fontSize: "14px" }}>Degree: {app.degree}</p>
                    </div>
                    <div style={{ display: "flex", gap: "10px" }}>
                      {href ? (
                        <a href={href} target="_blank" rel="noreferrer" style={{ padding: "8px 15px", border: "1px solid #0a66c2", color: "#0a66c2", borderRadius: "20px", textDecoration: "none", fontWeight: "bold", fontSize: "14px" }}>📄 Download CV</a>
                      ) : <span style={{ color: "#999", fontSize: "14px" }}>No CV</span>}
                      <button onClick={() => handleRemoveApplicant(app._id)} style={{ padding: "8px 15px", background: "#dc3545", color: "white", border: "none", borderRadius: "20px", cursor: "pointer", fontWeight: "bold", fontSize: "14px" }}>Remove</button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === "search" && (
        <div style={{ background: "#fff", padding: "20px", borderRadius: "8px", border: "1px solid #ddd" }}>
          <h2 style={{ fontSize: "24px", marginBottom: "20px" }}>🔍 Search Candidates</h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px", marginBottom: "15px" }}>
            <select
              value={filters.jobId}
              onChange={e => setFilters({ ...filters, jobId: e.target.value })}
              style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "4px" }}
            >
              <option value="">All Jobs</option>
              {jobs.map(j => <option key={j._id} value={j._id}>{j.jobTitle} ({j.status})</option>)}
            </select>

            <input
              type="text"
              placeholder="Keyword (Name/Email)"
              value={filters.keyword}
              onChange={e => setFilters({ ...filters, keyword: e.target.value })}
              style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "4px" }}
            />

            <select
              value={filters.degree}
              onChange={e => setFilters({ ...filters, degree: e.target.value })}
              style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "4px" }}
            >
              <option value="Any">Any Degree</option>
              <option value="Bachelors">Bachelors</option>
              <option value="Masters">Masters</option>
              <option value="PhD">PhD</option>
            </select>

            <input
              type="number"
              placeholder="Experience (years)"
              value={filters.experience}
              onChange={e => setFilters({ ...filters, experience: e.target.value })}
              style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "4px" }}
            />

            <input
              type="number"
              placeholder="Expected Salary"
              value={filters.expectedSalary}
              onChange={e => setFilters({ ...filters, expectedSalary: e.target.value })}
              style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "4px" }}
            />
          </div>

          

          {searchResults.length > 0 ? (
            <div style={{ marginTop: "20px" }}>
              <h4 style={{ color: "green", marginBottom: "15px" }}>✅ {searchResults.length} candidate{searchResults.length !== 1 ? "s" : ""} found</h4>
              {searchResults.map(c => {
                const href = cvHref(c.resumeUrl);
                return (
                  <div key={c._id} style={{ padding: "15px", borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                    <div>
                      <strong style={{ color: "#0a66c2", fontSize: "16px" }}>{c.userEmail}</strong>
                      <p style={{ margin: "5px 0", fontSize: "14px" }}>Name: {c.fullName || "N/A"}</p>
                      <p style={{ margin: "5px 0", fontSize: "14px" }}>Phone: {c.phone || "N/A"}</p>
                      <p style={{ margin: "5px 0", fontSize: "14px" }}>Degree: {c.degree} | Exp: {c.experience} yrs | Salary: ${c.expectedSalary || 0}</p>
                    </div>
                    {href && (
                      <a href={href} target="_blank" rel="noreferrer" style={{ padding: "8px 15px", border: "1px solid #0a66c2", color: "#0a66c2", borderRadius: "20px", textDecoration: "none", fontWeight: "bold", whiteSpace: "nowrap" }}>
                        📄 Download CV
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <p style={{ marginTop: "20px", color: "#666" }}>
              {searching ? "Loading candidates..." : (searchResults.length === 0 ? "No candidates match these filters. Try adjusting them." : "")}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default RecruiterDashboard;
