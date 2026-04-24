// FeedbackPage.jsx
import React, { useEffect, useState } from "react";
import "../assets/css/UserToArtistFeedback.css"; // Add this import

const UserToArtistFeedback = () => {
  const [artists, setArtists] = useState([]);
  const [form, setForm] = useState({
    artistId: "",
    rating: "",
    comment: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true); // Optional loading state
  const [selectedRating, setSelectedRating] = useState(null);

  // Fetch artists from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/artists")
      .then((res) => res.json())
      .then((data) => {
        setArtists(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setMessage("❌ Failed to load artists");
        setLoading(false);
      });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRatingSelect = (rating) => {
    setSelectedRating(rating);
    setForm({ ...form, rating: rating.toString() });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    
    if (!token) {
      setMessage("❌ Please login first");
      return;
    }

    // Convert artistId and rating to integers before sending
    const payload = {
      artistId: parseInt(form.artistId),
      rating: parseInt(form.rating),
      comment: form.comment,
    };

    try {
      const response = await fetch(
        "http://localhost:5000/api/user-to-artist-feedback",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            artistId: parseInt(form.artistId),
            rating: parseInt(form.rating),
            comment: form.comment,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("✅ Feedback submitted successfully!");
        setForm({
          artistId: "",
          rating: "",
          comment: "",
        });
        setSelectedRating(null);
        
        // Clear success message after 5 seconds
        setTimeout(() => setMessage(""), 5000);
      } else {
        setMessage(data.message || "❌ Submission failed");
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Server error");
    }
  };

  return (
    <div className="feedback-container">
      <div className="bg-shape bg-shape-1"></div>
      <div className="bg-shape bg-shape-2"></div>
      
      <div className="feedback-wrapper">
        <div className="feedback-header">
          <h2>Share Your Feedback</h2>
          <p>Help artists grow by sharing your experience</p>
        </div>

        <div className="feedback-card">
          {loading ? (
            <div className="loading-state">
              <div className="loading-spinner"></div>
              <p>Loading artists...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">🎨</span>
                  Select Artist
                </label>
                <select
                  name="artistId"
                  value={form.artistId}
                  onChange={handleChange}
                  className="custom-select"
                  required
                >
                  <option value="">Choose an artist</option>
                  {artists.map((artist) => (
                    <option key={artist.id} value={artist.id}>
                      {artist.artistName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="rating-container">
                <div className="rating-label">
                  <span className="label-icon">⭐</span>
                  Rate Your Experience
                </div>
                <div className="stars-wrapper">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <label
                      key={rating}
                      className={`rating-option ${selectedRating === rating ? 'selected' : ''}`}
                      onClick={() => handleRatingSelect(rating)}
                    >
                      <input
                        type="radio"
                        name="rating"
                        value={rating}
                        checked={form.rating === rating.toString()}
                        onChange={handleChange}
                        required
                      />
                      <span className="rating-star">{rating === 1 ? '⭐' : rating === 2 ? '⭐⭐' : rating === 3 ? '⭐⭐⭐' : rating === 4 ? '⭐⭐⭐⭐' : '⭐⭐⭐⭐⭐'}</span>
                      <span className="rating-value">{rating}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">💬</span>
                  Your Feedback
                </label>
                <textarea
                  name="comment"
                  placeholder="Share your experience with this artist..."
                  value={form.comment}
                  onChange={handleChange}
                  className="custom-textarea"
                  required
                />
              </div>

              <button type="submit" className="submit-btn">
                Submit Feedback
                <span className="btn-icon">→</span>
              </button>
            </form>
          )}

          {message && (
            <div className={`message-alert ${message.includes('✅') ? 'success' : 'error'}`}>
              <span className="message-icon">{message.includes('✅') ? '✓' : '⚠️'}</span>
              <span className="message-text">{message}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserToArtistFeedback;