import React, { useState, useEffect } from "react";
import axios from "axios";

const ProfilePage = ({ userEmail, role }) => {
  const [profile, setProfile] = useState({
    fullName: "", phone: "", address: "", industry: "", bio: "", image: null
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:1008/api/profile/${userEmail}`)
      .then(res => {
        if (res.data && res.data.data) {
          setProfile(res.data.data);
          if (res.data.data.profileImage) {
            setImagePreview(`http://localhost:1008/${res.data.data.profileImage}`);
          }
        }
      })
      .catch(err => console.log("No profile found yet, create one!"));
  }, [userEmail]);

  const handleChange = (e) => setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleDrag = (e) => {
    e.preventDefault(); e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault(); e.stopPropagation(); setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setProfile({ ...profile, image: file });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setProfile({ ...profile, image: file });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("email", userEmail);
    data.append("role", role);
    data.append("fullName", profile.fullName);
    data.append("phone", profile.phone);
    data.append("address", profile.address);
    data.append("industry", profile.industry);
    data.append("bio", profile.bio);
    if (profile.image) data.append("image", profile.image);

    try {
      await axios.post("http://localhost:1008/api/profile", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setMessage("✅ Profile saved successfully!");
    } catch (err) {
      setMessage("❌ Error saving profile.");
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", background: "white", padding: "30px", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
      <h2>My Profile</h2>
      {message && <p style={{ padding: "10px", background: message.includes("✅") ? "#e9f5ec" : "#fce8e8", color: message.includes("✅") ? "green" : "red", borderRadius: "5px" }}>{message}</p>}
      
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={{ width: "100px", height: "100px", borderRadius: "50%", background: "#eee", overflow: "hidden", display: "flex", justifyContent: "center", alignItems: "center" }}>
            {imagePreview ? <img src={imagePreview} alt="Profile" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span>No Photo</span>}
          </div>
          
          <div onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}
            style={{ flex: 1, border: dragActive ? "2px dashed #007bff" : "2px dashed #ccc", padding: "20px", textAlign: "center", borderRadius: "8px", background: dragActive ? "#f0f8ff" : "#fafafa" }}>
            <input type="file" id="profile-upload" onChange={handleImageChange} accept="image/*" style={{ display: "none" }} />
            <label htmlFor="profile-upload" style={{ cursor: "pointer", color: "#007bff", fontWeight: "bold" }}>
              Drag & Drop Profile Picture, or click to browse
            </label>
          </div>
        </div>

        <input type="text" name="fullName" placeholder="Full Name" value={profile.fullName || ""} onChange={handleChange} required style={{ padding: "10px" }} />
        <input type="text" name="phone" placeholder="Phone Number" value={profile.phone || ""} onChange={handleChange} required style={{ padding: "10px" }} />
        <input type="text" name="address" placeholder="Address" value={profile.address || ""} onChange={handleChange} style={{ padding: "10px" }} />
        <input type="text" name="industry" placeholder="Industry (e.g., Tech, Finance)" value={profile.industry || ""} onChange={handleChange} style={{ padding: "10px" }} />
        <textarea name="bio" placeholder="Short Bio" value={profile.bio || ""} onChange={handleChange} rows="4" style={{ padding: "10px" }} />

        <button type="submit" style={{ padding: "12px", background: "#007bff", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>Save Profile</button>
      </form>
    </div>
  );
};
export default ProfilePage;
