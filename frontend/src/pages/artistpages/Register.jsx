// pages/Register.jsx
import React, { useState } from "react";
import "../../assets/css/register.css";
import Footer from "../../components/Footer";
import Artistcategory from "../../components/Artistcategory";
import Cities from "../../components/Cities";

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    artistName: "",
    artistid: "",    // updated key for backend
    experience: "",
    bio: "",
    cityid: "",      // updated key for backend
    agreeTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [registered, setRegistered] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Handle city selection
  const citydata = (cityid) => {
    console.log("Selected city id:", cityid);
    setFormData((prev) => ({ ...prev, cityid: cityid }));
  };

  // Handle artist selection
  const artistdata = (artistid) => {
    console.log("Selected artist id:", artistid);
    setFormData((prev) => ({ ...prev, artistid: artistid }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters!");
      return;
    }

    if (!formData.agreeTerms) {
      alert("Please agree to the Terms & Conditions");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/artistinsert", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Registration failed");
      }

      setRegistered(true);

      setTimeout(() => {
        setRegistered(false);
        setFormData({
          fullName: "",
          email: "",
          password: "",
          confirmPassword: "",
          artistName: "",
          artistid: "",
          experience: "",
          bio: "",
          cityid: "",
          agreeTerms: false,
        });
      }, 3000);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <div className="register-hero">
        <div className="container">
          <h1>Join as an Artist</h1>
          <p>Showcase your artwork to the world and connect with art lovers</p>
        </div>
      </div>

      {/* Registration Form */}
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {registered && (
              <div className="success-message">
                <span className="success-icon">✓</span>
                <div>
                  <h4>Registration Successful!</h4>
                  <p>
                    Welcome to our artist community. Please check your email to
                    verify your account.
                  </p>
                </div>
              </div>
            )}

            <div className="register-card">
              <div className="register-header">
                <h2>Artist Registration</h2>
                <p>Create your account and start sharing your art</p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="row">
                  {/* Full Name */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      className="form-control"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>

                  {/* Artist Name */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Artist Name *</label>
                    <input
                      type="text"
                      name="artistName"
                      className="form-control"
                      value={formData.artistName}
                      onChange={handleChange}
                      required
                      placeholder="Your professional artist name"
                    />
                  </div>

                  {/* City */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label">City *</label>
                    <Cities citydata={citydata} />
                  </div>

                  {/* Art Style */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Primary Art Style *</label>
                    <Artistcategory artistdata={artistdata} />
                  </div>

                  {/* Email */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="you@example.com"
                    />
                  </div>

                  {/* Experience */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Years of Experience</label>
                    <select
                      name="experience"
                      className="form-control"
                      value={formData.experience}
                      onChange={handleChange}
                    >
                      <option value="">Select experience</option>
                      <option value="0-1">Less than 1 year</option>
                      <option value="1-3">1-3 years</option>
                      <option value="3-5">3-5 years</option>
                      <option value="5-10">5-10 years</option>
                      <option value="10+">10+ years</option>
                    </select>
                  </div>

                  {/* Password */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Password *</label>
                    <div className="password-wrapper">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        className="form-control"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        placeholder="Minimum 6 characters"
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? "👁️" : "👁️‍🗨️"}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Confirm Password *</label>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="confirmPassword"
                      className="form-control"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      placeholder="Re-enter your password"
                    />
                  </div>

                  {/* Terms */}
                  <div className="col-md-12 mb-3">
                    <label className="form-check-label">
                      <input
                        type="checkbox"
                        name="agreeTerms"
                        checked={formData.agreeTerms}
                        onChange={handleChange}
                      />{" "}
                      I agree to the Terms & Conditions
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="col-md-12">
                    <button type="submit" className="register-btn">
                      Register as Artist
                    </button>
                  </div>

                  {/* Login Link */}
                  <div className="col-md-12 text-center mt-3">
                    <p className="login-link">
                      Already have an account? <a href="/login">Login here</a>
                    </p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Register;