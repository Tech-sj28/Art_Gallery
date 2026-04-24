// components/Navbar.js (with corrected icon names - optional)
import React, { useState, useEffect } from "react";
import "../assets/css/Navbar.css";
import { Link } from "react-router-dom";

const Navbar = ({ role }) => {
  console.log(role);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      alert(`Searching for: ${searchQuery}`);
      setSearchQuery("");
    }
  };

  return (
    <>
      <nav
        className={`navbar navbar-expand-lg fixed-top ${scrolled ? "navbar-scrolled" : "navbar-transparent"}`}
      >
        <div className="container">
          {/* Brand */}
          <Link className="navbar-brand" to="/">
            <div className="brand-wrapper">
              <span className="brand-icon">🎨</span>
              <span className="brand-text">ArtGallery</span>
              <span className="brand-dot">.</span>
            </div>
          </Link>

          {/* Mobile toggle */}
          <button
            className="navbar-toggler"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className={`collapse navbar-collapse ${mobileMenuOpen ? "show" : ""}`}
          >
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              {/* Guest */}
              {!role && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link active" to="/">
                      🏠 Home
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/Gallery">
                      🖼️ Gallery
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/ArtistLogin">
                      🎨 Artist Login
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/artistregsiter">
                      📝 Register Artist
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/registerUser">
                      👤 Register User
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/adminlogin">
                      🛠️ Admin Login
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/UserLogin">
                      🔐 User Login
                    </Link>
                  </li>
                </>
              )}

              {/* User */}
              {role === "user" && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link active" to="/">
                      🏠 Home
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/UserAuction">
                      💰 Live Auctions
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/UserWinnings">
                      🏆 My Winnings
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/Myorders">
                      💬 My Orders
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/Usertoartistfeeback">
                      💬 Give Feedback
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/UserFeedbackReplies">
                      📨 Feedback Replies
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link btn-outline-danger" to="/Logout">
                      🚪 Logout
                    </Link>
                  </li>
                </>
              )}

              {/* Artist */}
              {role === "artist" && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link active" to="/">
                      🏠 Home
                    </Link>
                  </li>
                  
                  <li className="nav-item">
                    <Link className="nav-link" to="/MyArtworks">
                      📊 My Artworks
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/ArtistSales">
                      📊 My Sales
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/AddArtwork">
                      ➕ Add Artwork
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/ArtistFeedback">
                      💬 User Feedback
                    </Link>
                  </li>
                  

                  <li className="nav-item">
                    <Link className="nav-link btn-outline-danger" to="/Logout">
                      🚪 Logout
                    </Link>
                  </li>
                </>
              )}

              {/* Admin */}
              {role === "admin" && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link active" to="/">
                      🏠 Home
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/UsersFeedback">
                      💬 User Feedbacks
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/AdminViewArts">
                      🖼️ View Arts
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/AdminPublishGallery">
                      📢 Publish to Gallery
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/Allbidwinhistory">
                      📜 Bid History
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link btn-danger" to="/Logout">
                      🚪 Logout
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {/* Spacer to prevent content hiding */}
      <div className="navbar-spacer"></div>
    </>
  );
};

export default Navbar;