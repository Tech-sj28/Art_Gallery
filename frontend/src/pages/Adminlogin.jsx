// pages/AdminLogin.jsx - Clean vertical layout
import React, { useState } from "react";
import "../assets/css/AdminLogin.css";
import { useNavigate } from "react-router-dom";

const AdminLogin = ({ updaterole }) => {
  const navigate = useNavigate();
  let [data, setdata] = useState({ email: "", password: "" });

  let boxdata = (e) => {
    const { name, value } = e.target;
    setdata((old) => ({ ...old, [name]: value }));
  };

  let submithandler = async (e) => {
    e.preventDefault();
    let response = await fetch("http://localhost:5000/adminlogin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    let result = await response.json();
    if (response.status === 400) {
      alert(result.msg);
    } else {
      localStorage.setItem("token", result.token);
      localStorage.setItem("adminid", result.adminid);
      localStorage.setItem("role", result.role);
      if (updaterole) updaterole(result.role);
      navigate("/");
    }
  };

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="admin-login-container">
      <div className="admin-bg"></div>
      
      <div className="login-wrapper">
        {/* All text content - stacked vertically above the form */}
        <div className="login-header">
          <div className="logo">
            <span className="logo-icon">🎨</span>
            <span className="logo-text">ArtGallery</span>
          </div>
          <h2>Admin Login</h2>
          <p>Access your dashboard</p>
        </div>

        {/* Login form - appears below the text */}
        <form onSubmit={submithandler} className="login-form">
          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}

          <div className="form-group">
            <label className="input-label">
              <span className="label-icon">📧</span>
              Email Address
            </label>
            <input
              name="email"
              value={data.email}
              onChange={boxdata}
              type="email"
              className="input-field"
              placeholder="admin@artgallery.com"
              required
            />
          </div>

          <div className="form-group">
            <label className="input-label">
              <span className="label-icon">🔒</span>
              Password
            </label>
            <div className="password-field">
              <input
                name="password"
                value={data.password}
                onChange={boxdata}
                type={showPassword ? "text" : "password"}
                className="input-field"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                className="password-eye"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          <div className="form-options">
            <label className="checkbox-label">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
            <a href="#" className="forgot-link">
              Forgot password?
            </a>
          </div>

          <button type="submit" className="login-btn">
            Sign In
            <span className="btn-arrow">→</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;