import React, { useState } from "react";

// No menu icon or navigation on Register page
export default function Register({ onRegister }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [profilePic, setProfilePic] = useState(null);
  const [profilePicUrl, setProfilePicUrl] = useState("");
  const [error, setError] = useState("");

  const handlePicChange = (e) => {
    const file = e.target.files[0];
    setProfilePic(file);
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setProfilePicUrl(reader.result);
      reader.readAsDataURL(file);
    } else {
      setProfilePicUrl("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      setError("All fields are required");
      return;
    }
    onRegister({ name, email, phone, profilePic: profilePicUrl });
  };

  return (
    <section className="auth-panel">
      <h2>Register</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <input className="form-input" type="text" value={name} onChange={e => setName(e.target.value)} required placeholder=" " autoComplete="name" />
          <label className="form-label">Name</label>
        </div>
        <div className="form-group">
          <input className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder=" " autoComplete="email" />
          <label className="form-label">Email</label>
        </div>
        <div className="form-group">
          <input className="form-input" type="tel" value={phone} onChange={e => setPhone(e.target.value)} required placeholder=" " autoComplete="tel" />
          <label className="form-label">Phone Number</label>
        </div>
        <div className="form-group">
          <input className="form-input" type="file" accept="image/*" onChange={handlePicChange} />
          <label className="form-label">Profile Picture</label>
          {profilePicUrl && <img src={profilePicUrl} alt="Profile Preview" style={{ width: 60, height: 60, borderRadius: "50%", marginTop: 8 }} />}
        </div>
        {error && <div className="form-error">{error}</div>}
        <button className="btn-primary" type="submit">Register</button>
      </form>
    </section>
  );
}
