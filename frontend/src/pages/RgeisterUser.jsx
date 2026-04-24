// pages/RegisterUser.jsx
import React, { useState } from "react";
import "../assets/css/RegisterUser.css";

const RegisterUser = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    dob: "",
    gender: "",
    terms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Frontend validation
    if (!formData.fullName || !formData.email || !formData.password) {
      setError("Please fill in all required fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (!formData.terms) {
      setError("Please agree to the Terms & Conditions");
      return;
    }

    setError("");

    try {
      const response = await fetch("http://localhost:5000/userregister", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
          dob: formData.dob,
          gender: formData.gender,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setRegistered(true);
        setFormData({
          fullName: "",
          email: "",
          password: "",
          confirmPassword: "",
          phone: "",
          dob: "",
          gender: "",
          terms: false,
        });

        // Reset registration success after 3 seconds
        setTimeout(() => setRegistered(false), 3000);
      } else {
        setError(data.message || "Registration failed. Please try again.");
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      setError("Server error. Please try again later.");
    }
  };

  return (
    <div className="user-register-container">
      {/* Animated Background Shapes */}
      <div className="bg-shape bg-shape-1"></div>
      <div className="bg-shape bg-shape-2"></div>
      <div className="bg-shape bg-shape-3"></div>
      <div className="bg-shape bg-shape-4"></div>

      <div className="registration-wrapper">
        <div className="registration-container">
          <div className="register-header">
            <div className="logo">
              <span className="logo-icon">🎨</span>
              <span className="logo-text">ArtGallery</span>
            </div>
            <h2>Create Account</h2>
            <p>Join our art community and discover amazing artworks</p>
          </div>

          {registered && (
            <div className="success-message">
              <span className="success-icon">✓</span>
              <div>
                <h4>Registration Successful!</h4>
                <p>
                  Welcome to ArtGallery! Please check your email to verify your
                  account.
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              <p>{error}</p>
            </div>
          )}

          <form className="register-form" onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-half">
                <div className="form-group">
                  <label className="form-label">
                    <span className="label-icon">👤</span>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    className="form-control"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
              </div>

              <div className="col-full">
                <div className="form-group">
                  <label className="form-label">
                    <span className="label-icon">📧</span>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div className="col-half">
                <div className="form-group">
                  <label className="form-label">
                    <span className="label-icon">🔒</span>
                    Password *
                  </label>
                  <div className="password-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      className="form-control"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Minimum 6 characters"
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>
              </div>

              <div className="col-half">
                <div className="form-group">
                  <label className="form-label">
                    <span className="label-icon">✓</span>
                    Confirm Password *
                  </label>
                  <div className="password-wrapper">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      className="form-control"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Re-enter password"
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      {showConfirmPassword ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>
              </div>

              <div className="col-full">
                <div className="form-group">
                  <label className="form-label">
                    <span className="label-icon">📱</span>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-control"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="col-half">
                <div className="form-group">
                  <label className="form-label">
                    <span className="label-icon">🎂</span>
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    name="dob"
                    className="form-control"
                    value={formData.dob}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="col-half">
                <div className="form-group">
                  <label className="form-label">
                    <span className="label-icon">⚥</span>
                    Gender
                  </label>
                  <select
                    name="gender"
                    className="form-control"
                    value={formData.gender}
                    onChange={handleChange}
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer-not">Prefer not to say</option>
                  </select>
                </div>
              </div>

              <div className="col-full">
                <div className="form-group terms-checkbox">
                  <label>
                    <input
                      type="checkbox"
                      name="terms"
                      checked={formData.terms}
                      onChange={handleChange}
                    />
                    I agree to the Terms & Conditions *
                  </label>
                </div>
              </div>

              <div className="col-full">
                <button type="submit" className="register-btn">
                  Create Account
                  <span className="btn-icon">→</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterUser;