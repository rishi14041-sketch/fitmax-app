import React, { useState } from "react";
import { apiRequest, setToken } from "../utils/api";

export default function Login({ onLogin, onSwitchToSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await apiRequest("/login", {
        method: "POST",
        body: { email, password },
      });
      setToken(data.token);
      onLogin({ email, token: data.token });
    } catch (err) {
      setError(err.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-panel">
      <h2>Login to Fitmax</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <input className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder=" " autoComplete="email" />
          <label className="form-label">Email</label>
        </div>
        <div className="form-group">
          <input className="form-input" type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder=" " autoComplete="current-password" />
          <label className="form-label">Password</label>
        </div>
        {error && <div className="form-error">{error}</div>}
        <button className="btn-primary" type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
      </form>
      {/* Registration link removed */}
    </section>
  );
}
