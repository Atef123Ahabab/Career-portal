import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:1008/api";
const emptyUserForm = { userId: "", adminId: "", riskLevel: "low", reason: "" };
const emptyJobForm  = { jobId:  "", adminId: "", riskLevel: "low", reason: "" };

const FraudPage = () => {
  const [flaggedUsers, setFlaggedUsers] = useState([]);
  const [flaggedJobs, setFlaggedJobs]   = useState([]);
  const [userFlagForm, setUserFlagForm] = useState(emptyUserForm);
  const [jobFlagForm, setJobFlagForm]   = useState(emptyJobForm);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const refresh = async () => {
    setLoading(true); setErr("");
    try {
      const r = await axios.get(API + "/admin/flags");
      const d = r.data.data || r.data;
      setFlaggedUsers(d.flaggedUsers || []);
      setFlaggedJobs(d.flaggedJobs || []);
    } catch (e) {
      console.error(e);
      setErr("Failed to load flagged entities.");
    }
    setLoading(false);
  };

  useEffect(() => { refresh(); }, []);

  const setByName = (setter) => (e) =>
    setter((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const flagUser = async (e) => {
    e.preventDefault(); setMsg(""); setErr("");
    try {
      await axios.put(API + "/admin/users/" + userFlagForm.userId + "/flag", userFlagForm);
      setUserFlagForm(emptyUserForm); setMsg("User flagged");
      refresh();
    } catch (error) {
      setErr(error.response?.data?.message || "Failed to flag user");
    }
  };

  const flagJob = async (e) => {
    e.preventDefault(); setMsg(""); setErr("");
    try {
      await axios.put(API + "/admin/jobs/" + jobFlagForm.jobId + "/flag", jobFlagForm);
      setJobFlagForm(emptyJobForm); setMsg("Job flagged");
      refresh();
    } catch (error) {
      setErr(error.response?.data?.message || "Failed to flag job");
    }
  };

  const unflagUser = async (userId) => {
    setMsg(""); setErr("");
    try { await axios.put(API + "/admin/users/" + userId + "/unflag", {}); setMsg("User unflagged"); refresh(); }
    catch (error) { setErr("Failed to unflag user"); }
  };

  const unflagJob = async (jobId) => {
    setMsg(""); setErr("");
    try { await axios.put(API + "/admin/jobs/" + jobId + "/unflag", {}); setMsg("Job unflagged"); refresh(); }
    catch (error) { setErr("Failed to unflag job"); }
  };

  if (loading) return <p>Loading fraud data...</p>;

  return (
    <div>
      {msg && <p style={{ color: "green" }}>{msg}</p>}
      {err && <p style={{ color: "red" }}>{err}</p>}

      <h2>Flag Suspicious User Account</h2>
      <form onSubmit={flagUser} style={{ display: "grid", gap: 8, maxWidth: 400 }}>
        <input name="userId"  placeholder="User ID"  value={userFlagForm.userId}  onChange={setByName(setUserFlagForm)} required />
        <input name="adminId" placeholder="Admin ID" value={userFlagForm.adminId} onChange={setByName(setUserFlagForm)} required />
        <select name="riskLevel" value={userFlagForm.riskLevel} onChange={setByName(setUserFlagForm)}>
          <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
        </select>
        <input name="reason" placeholder="Reason" value={userFlagForm.reason} onChange={setByName(setUserFlagForm)} required />
        <button type="submit">Flag User</button>
      </form>

      <h2>Flag Fake/Spam Job Posting</h2>
      <form onSubmit={flagJob} style={{ display: "grid", gap: 8, maxWidth: 400 }}>
        <input name="jobId"   placeholder="Job ID"   value={jobFlagForm.jobId}   onChange={setByName(setJobFlagForm)} required />
        <input name="adminId" placeholder="Admin ID" value={jobFlagForm.adminId} onChange={setByName(setJobFlagForm)} required />
        <select name="riskLevel" value={jobFlagForm.riskLevel} onChange={setByName(setJobFlagForm)}>
          <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
        </select>
        <input name="reason" placeholder="Reason" value={jobFlagForm.reason} onChange={setByName(setJobFlagForm)} required />
        <button type="submit">Flag Job</button>
      </form>

      <h2>Flagged Users</h2>
      {flaggedUsers.length === 0 ? <p>No flagged users.</p> : flaggedUsers.map((u) => (
        <div key={u.userId || u._id} style={{ border: "1px solid #ddd", padding: 8, marginBottom: 8 }}>
          <h3>{u.fullName || u.userId || u._id}</h3>
          <p><b>Risk:</b> {u.fraudStatus?.riskLevel || "N/A"} — <b>Reason:</b> {u.fraudStatus?.reason || "(none)"}</p>
          <button onClick={() => unflagUser(u.userId || u._id)}>Unflag</button>
        </div>
      ))}

      <h2>Flagged Job Postings</h2>
      {flaggedJobs.length === 0 ? <p>No flagged jobs.</p> : flaggedJobs.map((j) => (
        <div key={j._id} style={{ border: "1px solid #ddd", padding: 8, marginBottom: 8 }}>
          <h3>{j.jobTitle}</h3>
          <button onClick={() => unflagJob(j._id)}>Unflag</button>
        </div>
      ))}
    </div>
  );
};

export default FraudPage;
