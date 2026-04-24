import React, { useEffect, useState } from "react";
import "../assets/css/ArtistFeedback.css"; // Add this import

const ArtistFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [replyText, setReplyText] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch all feedbacks for logged-in artist
  useEffect(() => {
    const token = localStorage.getItem("artistToken");
    if (!token) {
      setMessage("❌ Please login as artist first");
      setLoading(false);
      return;
    }

    fetch("http://localhost:5000/api/artist-feedback", {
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
        setLoading(false);
      });
  }, []);

  const handleReplyChange = (feedbackId, text) => {
    setReplyText({ ...replyText, [feedbackId]: text });
  };

  const handleReplySubmit = (feedbackId) => {
    const token = localStorage.getItem("artistToken");
    if (!token) {
      setMessage("❌ Please login as artist first");
      return;
    }

    fetch("http://localhost:5000/api/reply-feedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        feedbackId,
        reply: replyText[feedbackId],
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message);
        // Auto clear message after 3 seconds
        setTimeout(() => setMessage(""), 3000);
        
        setFeedbacks((prev) =>
          prev.map((f) =>
            f.id === feedbackId ? { ...f, reply: replyText[feedbackId] } : f
          )
        );
        // Clear reply text for this feedback
        setReplyText({ ...replyText, [feedbackId]: "" });
      })
      .catch((err) => {
        console.error(err);
        setMessage("❌ Error sending reply");
      });
  };

  // Calculate stats
  const totalFeedbacks = feedbacks.length;
  const averageRating = feedbacks.length > 0 
    ? (feedbacks.reduce((sum, fb) => sum + fb.rating, 0) / feedbacks.length).toFixed(1)
    : 0;
  const repliedCount = feedbacks.filter(fb => fb.reply).length;
  const pendingReplies = totalFeedbacks - repliedCount;

  // Function to render stars
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={`rating-star ${i > rating ? 'empty' : ''}`}>
          {i <= rating ? '★' : '☆'}
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="artist-feedback-container">
      <div className="bg-shape bg-shape-1"></div>
      <div className="bg-shape bg-shape-2"></div>
      
      <div className="artist-feedback-wrapper">
        <div className="artist-feedback-header">
          <h2>User Feedbacks</h2>
          <p>Review and respond to your valuable customer feedback</p>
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
              <span className="stat-text">Avg Rating:</span>
              <span className="stat-number">{averageRating}/5</span>
            </div>
            <div className="stat-card">
              <span className="stat-icon">✅</span>
              <span className="stat-text">Replied:</span>
              <span className="stat-number">{repliedCount}</span>
            </div>
            <div className="stat-card">
              <span className="stat-icon">⏳</span>
              <span className="stat-text">Pending:</span>
              <span className="stat-number">{pendingReplies}</span>
            </div>
          </div>
        )}

        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading feedbacks...</p>
          </div>
        ) : feedbacks.length === 0 && !message ? (
          <div className="empty-state">
            <span className="empty-icon">💬</span>
            <h3>No Feedbacks Yet</h3>
            <p>You haven't received any feedback from users yet.</p>
          </div>
        ) : (
          <div className="feedback-list">
            {feedbacks.map((fb) => (
              <div key={fb.id} className="feedback-card">
                <div className="feedback-card-header">
                  <div className="user-info">
                    <div className="user-avatar">
                      👤
                    </div>
                    <div className="user-details">
                      <h3>{fb.userName || "Anonymous User"}</h3>
                      <p>Customer</p>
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
                      <span>User Feedback</span>
                    </div>
                    <div className="feedback-text">
                      {fb.comment}
                    </div>
                    <div className="feedback-date">
                      <span>📅</span>
                      <span>Received on: {new Date(fb.createdAt).toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="reply-section">
                    <div className="reply-label">
                      <span>🎨</span>
                      <span>Your Reply</span>
                    </div>
                    {fb.reply ? (
                      <div className="reply-text">
                        {fb.reply}
                      </div>
                    ) : (
                      <div className="no-reply">
                        <span>⏳</span>
                        <span>No reply yet</span>
                      </div>
                    )}
                  </div>

                  <div className="reply-form">
                    <div className="reply-form-label">
                      <span>✏️</span>
                      <span>Write a Reply</span>
                    </div>
                    <textarea
                      className="reply-textarea"
                      placeholder="Write your response to this feedback..."
                      value={replyText[fb.id] || ""}
                      onChange={(e) => handleReplyChange(fb.id, e.target.value)}
                    />
                    <button 
                      className="reply-button"
                      onClick={() => handleReplySubmit(fb.id)}
                      disabled={!replyText[fb.id]}
                    >
                      Send Reply
                      <span className="button-icon">→</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {message && (
          <div className={`message-alert ${message.includes('✅') || message.includes('success') ? 'success' : 'error'}`}>
            <span className="message-icon">{message.includes('✅') ? '✓' : '⚠️'}</span>
            <span className="message-text">{message}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArtistFeedback;