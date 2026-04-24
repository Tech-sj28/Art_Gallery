import React, { useState } from 'react';
import '../assets/css/Footer.css'; // We'll create this CSS file

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
      console.log('Subscribed with email:', email);
    }
  };

  const socialLinks = [
    { name: 'Facebook', icon: '📘', url: '#', color: '#1877f2' },
    { name: 'Instagram', icon: '📷', url: '#', color: '#e4405f' },
    { name: 'Twitter', icon: '🐦', url: '#', color: '#1da1f2' },
    { name: 'Pinterest', icon: '📌', url: '#', color: '#bd081c' },
    { name: 'LinkedIn', icon: '🔗', url: '#', color: '#0077b5' }
  ];

  const quickLinks = [
    { name: 'About Us', url: '#', icon: 'ℹ️' },
    { name: 'Gallery', url: '#', icon: '🖼️' },
    { name: 'Exhibitions', url: '#', icon: '🎨' },
    { name: 'Artists', url: '#', icon: '👨‍🎨' },
    { name: 'Blog', url: '#', icon: '📝' }
  ];

  const supportLinks = [
    { name: 'FAQ', url: '#', icon: '❓' },
    { name: 'Shipping Info', url: '#', icon: '🚚' },
    { name: 'Returns', url: '#', icon: '↩️' },
    { name: 'Privacy Policy', url: '#', icon: '🔒' },
    { name: 'Terms of Service', url: '#', icon: '📜' }
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Main Footer Content */}
      <div className="footer-main">
        <div className="container">
          <div className="row">
            {/* About Section */}
            <div className="col-lg-4 col-md-6 mb-4 mb-lg-0">
              <div className="footer-section">
                <div className="footer-brand">
                  <span className="brand-icon">🎨</span>
                  <span className="brand-text">ArtGallery</span>
                  <span className="brand-dot">.</span>
                </div>
                <p className="footer-description">
                  Discover and collect extraordinary artworks from talented artists worldwide. 
                  We connect art lovers with unique pieces that inspire and transform spaces.
                </p>
                <div className="footer-stats">
                  <div className="stat-item">
                    <span className="stat-number">500+</span>
                    <span className="stat-label">Artworks</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">150+</span>
                    <span className="stat-label">Artists</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">50K+</span>
                    <span className="stat-label">Customers</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-2 col-md-6 mb-4 mb-lg-0">
              <div className="footer-section">
                <h5 className="footer-title">Quick Links</h5>
                <ul className="footer-links">
                  {quickLinks.map((link, index) => (
                    <li key={index}>
                      <a href={link.url} className="footer-link">
                        <span className="link-icon">{link.icon}</span>
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Support */}
            <div className="col-lg-2 col-md-6 mb-4 mb-lg-0">
              <div className="footer-section">
                <h5 className="footer-title">Support</h5>
                <ul className="footer-links">
                  {supportLinks.map((link, index) => (
                    <li key={index}>
                      <a href={link.url} className="footer-link">
                        <span className="link-icon">{link.icon}</span>
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact & Newsletter */}
            <div className="col-lg-4 col-md-6">
              <div className="footer-section">
                <h5 className="footer-title">Stay Updated</h5>
                <p className="newsletter-text">
                  Subscribe to get special offers, free giveaways, and exclusive deals.
                </p>
                
                {/* Newsletter Form */}
                <form className="newsletter-form" onSubmit={handleSubscribe}>
                  <div className="input-group">
                    <input
                      type="email"
                      className="newsletter-input"
                      placeholder="Your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <button type="submit" className="newsletter-btn">
                      Subscribe
                    </button>
                  </div>
                </form>

                {subscribed && (
                  <div className="success-message">
                    ✓ Thank you for subscribing!
                  </div>
                )}

                {/* Contact Info */}
                <div className="contact-info">
                  <div className="contact-item">
                    <span className="contact-icon">📧</span>
                    <a href="mailto:support@artgallery.com">support@artgallery.com</a>
                  </div>
                  <div className="contact-item">
                    <span className="contact-icon">📞</span>
                    <a href="tel:+919876543210">+91 98765 43210</a>
                  </div>
                  <div className="contact-item">
                    <span className="contact-icon">📍</span>
                    <span>123 Art District, Mumbai, India</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Social Media Bar */}
      <div className="footer-social">
        <div className="container">
          <div className="social-wrapper">
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className="social-link"
                  style={{ '--social-color': social.color }}
                  aria-label={social.name}
                >
                  <span className="social-icon">{social.icon}</span>
                  <span className="social-name">{social.name}</span>
                </a>
              ))}
            </div>
            <div className="payment-methods">
              <span className="payment-icon">💳</span>
              <span className="payment-icon">💵</span>
              <span className="payment-icon">🪙</span>
              <span className="payment-text">Secure Payments</span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-bottom">
        <div className="container">
          <div className="bottom-wrapper">
            <div className="copyright">
              <small>
                © {currentYear} ArtGallery. All rights reserved. 
                Crafted with <span className="heart">❤️</span> for art lovers
              </small>
            </div>
            <div className="footer-badges">
              <span className="badge">SSL Secure</span>
              <span className="badge">100% Authentic</span>
              <span className="badge">Free Shipping*</span>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button 
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        ↑
      </button>
    </footer>
  );
};

export default Footer;