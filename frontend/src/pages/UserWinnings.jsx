import React, { useEffect, useState } from "react";
import "../assets/css/UserWinnings.css"; // Add this import
import { useNavigate } from "react-router-dom";

const UserWinnings = () => {
  const navigate = useNavigate();
  const [wins, setWins] = useState([]);
  const [loading, setLoading] = useState(true); // Optional: add loading state

  useEffect(() => {
    fetchWins();
  }, []);

  const fetchWins = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/userwinnings", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      setWins(data);
    } catch (err) {
      console.error(err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Calculate total winnings
  const totalWinnings = wins.reduce(
    (sum, item) => sum + (item.winningBid || 0),
    0,
  );
  const goToCheckout = (item) => {
    navigate("/checkout", { state: item });
  };
  return (
    <div className="user-winnings-container">
      <div className="winnings-header">
        <h2>My Winnings</h2>
        <p>Congratulations on your auction victories!</p>
      </div>

      {wins.length > 0 && (
        <div className="stats-summary">
          <div className="stat-card">
            <span className="stat-number">{wins.length}</span>
            <span className="stat-label">Artworks Won</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">
              ₹{totalWinnings.toLocaleString()}
            </span>
            <span className="stat-label">Total Value</span>
          </div>
        </div>
      )}

      {loading ? (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading your winnings...</p>
        </div>
      ) : wins.length === 0 ? (
        <div className="empty-state">
          <h3>No Winnings Yet</h3>
          <p>Participate in auctions to win amazing artworks!</p>
        </div>
      ) : (
        <div className="winnings-grid">
          {wins.map((item, index) => (
            <div key={index} className="winning-card">
              <div className="card-image-container">
                <img
                  src={`http://localhost:5000${item.imagePath}`}
                  alt={item.title}
                  className="winning-image"
                />
                <div className="winner-badge">Winner!</div>
              </div>

              <div className="card-content">
                <h3 className="artwork-title">{item.title}</h3>
                <div className="artist-info">{item.artistName}</div>

                <div className="price-section">
                  <div className="price-label">Winning Price</div>
                  <div className="price-amount">{item.winningBid}</div>
                </div>

                <div className="celebration-section">
                  <p className="celebration-text">You won this auction!</p>
                </div>

                <div className="card-footer">
                  <div className="bid-info">
                    {new Date().toLocaleDateString()}
                  </div>
                </div>

                <div className="card-footer">
                  {/* <div className="bid-info">
                    {new Date().toLocaleDateString()}
                  </div> */}

                  <button
                    className={`btn ${item.isApproved ? "btn-success" : "btn-secondary"}`}
                    disabled={!item.isApproved}
                    onClick={() => goToCheckout(item)}
                  >
                    {item.isApproved
                      ? "Proceed to Payment"
                      : "Waiting for Approval"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserWinnings;
