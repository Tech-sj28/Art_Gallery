// pages/UserLogin.jsx - Form Left, Image Right
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/UserLogin.css";

const UserLogin = ({ updaterole }) => {
  const navigate = useNavigate();
  const [data, setData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Handle input changes
  let handleChange = (e) => {
    const { name, value } = e.target;
    setData((old) => ({ ...old, [name]: value }));
  };

  // Handle form submission
  let handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!data.email || !data.password) {
      alert("Please fill in all fields");
      setLoading(false);
      return;
    }

    try {
      let response = await fetch("http://localhost:5000/userlogin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      let result = await response.json();

      if (!response.ok) {
        alert(result.msg || "Something went wrong. Please try again.");
      } else {
        localStorage.setItem("token", result.token);
        localStorage.setItem("userid", result.userid);
        localStorage.setItem("role", result.role);

        if (updaterole) updaterole(result.role);

        alert("Login Successful! Welcome " + result.artistName);
        navigate("/");
      }
    } catch (error) {
      console.error("Network Error:", error);
      alert("Network error. Please check if server is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-login-container">
      <div className="user-login-wrapper">
        {/* Left Side - Form Section */}
        <div className="user-login-left">
          <div className="user-login-form-container">
            <div className="user-login-header">
              <div className="user-logo">
                <span className="logo-icon">🎨</span>
                <span className="logo-text">ArtGallery</span>
              </div>
              <h3>User Login</h3>
              <p>Sign in to explore and collect artworks</p>
            </div>

            <form onSubmit={handleSubmit} className="user-login-form">
              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">📧</span>
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={data.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="user@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">🔒</span>
                  Password
                </label>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={data.password}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle-btn"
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
                  Forgot Password?
                </a>
              </div>

              <button type="submit" className="login-submit-btn" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Logging in...
                  </>
                ) : (
                  <>
                    Login to Dashboard
                    <span className="btn-arrow">→</span>
                  </>
                )}
              </button>

              <div className="register-redirect">
                <p>
                  Don't have an account? <a href="/register">Register here</a>
                </p>
              </div>
            </form>
          </div>
        </div>

        {/* Right Side - Image Section */}
        <div className="user-login-right">
          <div className="user-login-image">
            <div >
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;