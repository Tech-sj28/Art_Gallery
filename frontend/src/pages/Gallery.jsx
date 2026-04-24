import React, { useEffect, useState } from "react";
import "../assets/css/Gallery.css"; // Add this import

const Gallery = () => {
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true); // Optional loading state

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const res = await fetch("http://localhost:5000/gallery");
      const data = await res.json();
      setGallery(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (id) => {
    try {
      // Get liked items from browser
      const likedItems = JSON.parse(localStorage.getItem("likedArt")) || [];
  
      // Already liked
      if (likedItems.includes(id)) {
        alert("You already liked this artwork!");
        return;
      }
  
      const res = await fetch(`http://localhost:5000/like/${id}`, {
        method: "PUT",
      });
  
      const data = await res.json();
  
      // Save in browser
      localStorage.setItem(
        "likedArt",
        JSON.stringify([...likedItems, id])
      );
  
      // Update UI
      setGallery((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, likes: data.likes } : item
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  // Calculate total likes
  const totalLikes = gallery.reduce((sum, item) => sum + (item.likes || 0), 0);

  return (
    <div className="gallery-container">
      <div className="gallery-header">
        <h2>Art Gallery</h2>
        <p>Discover and appreciate beautiful artworks from talented artists</p>
      </div>

      {gallery.length > 0 && (
        <div className="gallery-stats">
          <div className="stat-item">
            <span className="stat-icon">🖼️</span>
            <span className="stat-text">Artworks: <span className="stat-number">{gallery.length}</span></span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">❤️</span>
            <span className="stat-text">Total Likes: <span className="stat-number">{totalLikes}</span></span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">🏆</span>
            <span className="stat-text">Sold: <span className="stat-number">{gallery.filter(item => item.winnerName).length}</span></span>
          </div>
        </div>
      )}

      {loading ? (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <div className="loading-text">Loading artworks...</div>
        </div>
      ) : gallery.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">🖼️</span>
          <h3>No Artworks Found</h3>
          <p>Check back later for new artworks!</p>
        </div>
      ) : (
        <div className="gallery-grid">
          {gallery.map((item) => (
            <div key={item.id} className="art-card">
              <div className="art-image-container">
                <img
                  src={`http://localhost:5000${item.imagePath}`}
                  alt={item.title}
                  className="art-image"
                />
                
                {item.winnerName && (
                  <div className="winner-badge">
                    Sold
                  </div>
                )}
                {item.winnerName && (
                  <div className="sold-badge">
                    Completed
                  </div>
                )}
              </div>

              <div className="art-info">
                <h3 className="art-title">{item.title}</h3>
                
                <div className="artist-section">
                 
                  <span className="artist-name">{item.artistName}</span>
                </div>

                {item.winnerName && (
                  <div className="winner-info">
                    <span className="winner-icon">🏆</span>
                    <span className="winner-text">Winner: {item.winnerName}</span>
                  </div>
                )}

                <div className="price-info">
                  <span className="price-icon">💰</span>
                  <span className="price-text">{item.winningBid || 0}</span>
                </div>

                <button
                  className="like-button"
                  onClick={() => handleLike(item.id)}
                >
                  <span className="like-icon">❤️</span>
                  <span>Like</span>
                  <span className="like-count">({item.likes || 0})</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;