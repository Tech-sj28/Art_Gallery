import React, { useState, useEffect } from 'react';
import "../assets/css/UsersFeedback.css"; // Add this import

const UsersFeedback = () => {
  // Read token from localStorage (key is "token")
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [feedbacks, setFeedbacks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [authenticated, setAuthenticated] = useState(!!token);

  // Fetch feedbacks from backend
  const fetchFeedbacks = async (authToken) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:5000/feedbacks', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${authToken}` // sending token to backend
        }
      });

      if (response.status === 401) {
        setError('Invalid token. Access denied.');
        setAuthenticated(false);
        setFeedbacks([]);
        localStorage.removeItem('token'); // remove invalid token
      } else if (!response.ok) {
        throw new Error('Failed to fetch feedbacks');
      } else {
        const data = await response.json();
        setFeedbacks(data);
        setAuthenticated(true);
      }
    } catch (err) {
      setError(err.message);
    }

    setIsLoading(false);
  };

  // Check token on mount
  useEffect(() => {
    if (token) {
      fetchFeedbacks(token);
    }
  }, [token]);

  // Handle admin token submission
  const handleTokenSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('token', token); // save token to localStorage
    fetchFeedbacks(token);
  };

  // Calculate stats
  const totalFeedbacks = feedbacks.length;

  return (
    <div className="admin-feedback-container">
      <div className="bg-shape bg-shape-1"></div>
      <div className="bg-shape bg-shape-2"></div>
      
      <div className="admin-feedback-wrapper">
        <div className="admin-feedback-header">
          <h1>User Feedbacks</h1>
          <p>View and manage all customer feedback messages</p>
        </div>

        {/* Token Authentication */}
        {!authenticated && (
          <div className="token-form-container">
            <div className="token-card">
              <div className="token-icon">🔐</div>
              <h3>Admin Authentication</h3>
              <p>Please enter your admin token to access feedbacks</p>
              <form onSubmit={handleTokenSubmit} className="token-form">
                <div className="token-input-group">
                  <span className="token-input-icon">🔑</span>
                  <input
                    type="password"
                    placeholder="Enter admin token"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    required
                    className="token-input"
                  />
                </div>
                <button type="submit" className="token-btn">
                  Authenticate Access
                  <span>→</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="error-message">
            <span className="error-icon">⚠️</span>
            <span className="error-text">{error}</span>
          </div>
        )}

        {/* Feedback List */}
        {authenticated && (
          <div className="feedback-list-container">
            {totalFeedbacks > 0 && (
              <div className="stats-summary">
                <div className="stat-card">
                  <span className="stat-icon">💬</span>
                  <span className="stat-text">Total Feedbacks:</span>
                  <span className="stat-number">{totalFeedbacks}</span>
                </div>
              </div>
            )}

            {isLoading ? (
              <div className="loading-state">
                <div className="loading-spinner"></div>
                <div className="loading-text">Loading feedbacks...</div>
              </div>
            ) : feedbacks.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">📭</span>
                <h3>No Feedbacks Found</h3>
                <p>No customer feedback messages available at the moment.</p>
              </div>
            ) : (
              <table className="feedback-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Subject</th>
                    <th>Message</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {feedbacks.map((f) => (
                    <tr key={f.id}>
                      <td><span className="id-badge">#{f.id}</span></td>
                      <td><strong>{f.name}</strong></td>
                      <td>
                        <a href={`mailto:${f.email}`} className="email-link">
                          {f.email}
                        </a>
                      </td>
                      <td><span className="subject-badge">{f.subject}</span></td>
                      <td className="message-cell">{f.message}</td>
                      <td className="date-cell">{new Date(f.created_at).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default UsersFeedback;