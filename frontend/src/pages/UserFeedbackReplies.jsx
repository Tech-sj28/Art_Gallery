import React, { useEffect, useState } from "react";
import "../assets/css/UserFeedbackReplies.css"; // Add this import

const UserFeedbackReplies = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token"); // user token
    if (!token) {
      setMessage("❌ Please login first");
      setLoading(false);
      return;
    }

    fetch("http://localhost:5000/api/user-feedback-replies", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setFeedbacks(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setMessage("❌ Failed to load feedbacks");
        setLoading(false);
      });
  }, []);

  // Calculate stats
  const totalFeedbacks = feedbacks.length;
  const averageRating = feedbacks.length > 0 
    ? (feedbacks.reduce((sum, fb) => sum + fb.rating, 0) / feedbacks.length).toFixed(1)
    : 0;
  const repliedCount = feedbacks.filter(fb => fb.reply).length;

  // Function to render stars
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className="rating-star">
          {i <= rating ? '★' : '☆'}
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="feedback-replies-container">
      <div className="bg-shape bg-shape-1"></div>
      <div className="bg-shape bg-shape-2"></div>
      
      <div className="feedback-replies-wrapper">
        <div className="feedback-replies-header">
          <h2>Feedback & Replies</h2>
          <p>View all your feedback and artist responses</p>
        </div>

        {feedbacks.length > 0 && (
          <div className="stats-summary">
            <div className="stat-card">
              <span className="stat-icon">💬</span>
              <span className="stat-text">Total Feedback:</span>
              <span className="stat-number">{totalFeedbacks}</span>
            </div>
            <div className="stat-card">
              <span className="stat-icon">⭐</span>
              <span className="stat-text">Average Rating:</span>
              <span className="stat-number">{averageRating}/5</span>
            </div>
            <div className="stat-card">
              <span className="stat-icon">💬</span>
              <span className="stat-text">Replied:</span>
              <span className="stat-number">{repliedCount}</span>
            </div>
          </div>
        )}

        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading your feedback...</p>
          </div>
        ) : feedbacks.length === 0 && !message ? (
          <div className="empty-state">
            <span className="empty-icon">💬</span>
            <h3>No Feedback Yet</h3>
            <p>You haven't submitted any feedback to artists yet.</p>
            <button onClick={() => window.location.href = '/feedback'}>
              Submit Feedback
            </button>
          </div>
        ) : (
          <div className="feedback-list">
            {feedbacks.map((fb) => (
              <div key={fb.id} className="feedback-card">
                <div className="feedback-card-header">
                  <div className="artist-info">
                    <div className="artist-avatar">
                      🎨
                    </div>
                    <div className="artist-details">
                      <h3>{fb.artistName}</h3>
                      <p>Artist</p>
                    </div>
                  </div>
                  <div className="rating-badge">
                    <div className="rating-stars">
                      {renderStars(fb.rating)}
                    </div>
                    <span className="rating-value">({fb.rating})</span>
                  </div>
                </div>

                <div className="feedback-card-body">
                  <div className="feedback-section">
                    <div className="feedback-label">
                      <span>📝</span>
                      <span>Your Feedback</span>
                    </div>
                    <div className="feedback-text">
                      {fb.comment}
                    </div>
                    <div className="feedback-date">
                      <span>📅</span>
                      <span>Submitted on: {new Date(fb.createdAt).toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="reply-section">
                    <div className="reply-label">
                      <span>🎨</span>
                      <span>Artist's Reply</span>
                    </div>
                    {fb.reply ? (
                      <div className="reply-text">
                        {fb.reply}
                      </div>
                    ) : (
                      <div className="no-reply">
                        <span>⏳</span>
                        <span>No reply yet from the artist</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {message && (
          <div className="message-alert">
            <span className="message-icon">⚠️</span>
            <span className="message-text">{message}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserFeedbackReplies;