// ArtistLogin.jsx - Updated with image background in left div (no other changes)
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/ArtistLogin.css";

const ArtistLogin = ({ updaterole }) => {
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
      let response = await fetch("http://localhost:5000/artistlogin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      let result = await response.json();

      if (!response.ok) {
        // Handles 401, 403, 404, 500
        alert(result.msg || "Something went wrong. Please try again.");
      } else {
        // Login successful
        localStorage.setItem("artistToken", result.token);
        localStorage.setItem("artistId", result.artistId);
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
    <div className="artist-login-container">
      <div className="artist-login-wrapper">
        {/* Left Side - Image Section with Artist Portal text */}
        <div className="artist-login-left">
          <div className="artist-login-image">
            <div className="artist-overlay">
              <div className="artist-brand">
                <span className="artist-brand-icon">🎨</span>
                <h2 className=" text-white">Artist Portal</h2>
                <p>Showcase your creativity to the world</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form Section */}
        <div className="artist-login-right">
          <div className="artist-login-form-container">
            <div className="artist-login-header">
              <div className="artist-logo">
                <span className="logo-icon">🎨</span>
                <span className="logo-text">ArtGallery</span>
              </div>
              <h3>Artist Login</h3>
              <p>Sign in to manage your artworks and portfolio</p>
            </div>

            <form onSubmit={handleSubmit} className="artist-login-form">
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
                  placeholder="artist@example.com"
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
                  Don't have an artist account?{" "}
                  <a href="/register/artist">Register as Artist</a>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtistLogin;