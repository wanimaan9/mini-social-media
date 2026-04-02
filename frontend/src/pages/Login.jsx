import { useState } from "react";
import axios from "axios";
import "../index.css";

export default function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    try {
      const res = await axios.post("/api/auth/login", {
        email, password
      });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      axios.defaults.headers.common["Authorization"] = `Bearer ${res.data.token}`;
      setUser(res.data.user);
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  const handleSignup = async () => {
    setError("");
    try {
      const res = await axios.post("/api/auth/signup", {
        username, email, password
      });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      axios.defaults.headers.common["Authorization"] = `Bearer ${res.data.token}`;
      setUser(res.data.user);
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed!");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="title">Social Media App</h2>
        {error && <div style={{ color: '#e2264d', textAlign: 'center', fontWeight: 'bold' }}>{error}</div>}
        <input className="input-field" placeholder="username (required for signup)" value={username} onChange={e => setUsername(e.target.value)} />
        <input className="input-field" placeholder="email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="input-field" type="password" placeholder="password" value={password} onChange={e => setPassword(e.target.value)} />
        
        <div className="button-group">
          <button className="primary-btn" onClick={handleLogin}>Login</button>
          <button className="secondary-btn" onClick={handleSignup}>Sign Up</button>
        </div>
      </div>
    </div>
  );
}