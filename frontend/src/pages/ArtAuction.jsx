import React, { useEffect, useState } from "react"; 
import "../assets/css/ArtAuction.css";

const ArtAuction = () => {
  const [auctions, setAuctions] = useState([]);
  const [timeNow, setTimeNow] = useState(new Date());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAuctions();

    const interval = setInterval(() => {
      setTimeNow(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const fetchAuctions = async () => {
    try {
      const res = await fetch("http://localhost:5000/auctions");
      const data = await res.json();
      setAuctions(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getTimeLeft = (endTime) => {
    const diff = new Date(endTime) - timeNow;

    if (diff <= 0) return "Ended";

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    return `${hours}h ${mins}m ${secs}s`;
  };

  const handleBid = async (artworkId, bidAmount, highestBid, auctionEndTime) => {
    const now = new Date();
    const endTime = new Date(auctionEndTime);

    if (now > endTime) {
      alert("Auction has already ended");
      return;
    }

    if (isNaN(bidAmount)) {
      alert("Enter valid bid amount");
      return;
    }

    if (bidAmount <= highestBid) {
      alert("Bid must be higher than current highest");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        `http://localhost:5000/auctions/${artworkId}/bid`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ bidAmount }),
        }
      );

      const result = await res.json();

      if (!res.ok) throw new Error(result.message);

      alert(result.message);
      fetchAuctions();
    } catch (err) {
      alert(err.message);
    }
  };

  // Filter only live auctions
  const liveAuctions = auctions.filter(
    (art) => new Date(art.auctionEndTime) > timeNow
  );

  const totalBids = liveAuctions.reduce(
    (sum, art) => sum + (art.bidCount || 0),
    0
  );

  return (
    <div className="auction-container">
      <div className="auction-header">
        <h2>Live Auctions</h2>
        <p>Place your bids on exclusive artworks</p>
        <div className="live-indicator">
          <span></span>
          {liveAuctions.length} Active Auctions • {totalBids} Total Bids
        </div>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading auctions...</p>
        </div>
      ) : liveAuctions.length === 0 ? (
        <div className="empty-state">
          <h3>No Active Auctions</h3>
          <p>Check back later for new artworks!</p>
        </div>
      ) : (
        <div className="auctions-grid">
          {liveAuctions.map((art) => {
            const timeLeft = getTimeLeft(art.auctionEndTime);

            return (
              <div key={art.id} className="auction-card">
                <div className="image-container">
                  <img
                    src={`http://localhost:5000${art.imagePath}`}
                    className="auction-image"
                    alt={art.title}
                  />
                  <div className="bid-count-badge">
                    {art.bidCount || 0} Bids
                  </div>
                  <div className="status-badge active">Live</div>
                </div>

                <div className="card-content">
                  <div className="card-top">
                    <h3 className="artwork-title">{art.title}</h3>
                    <div className="artist-name">{art.artistName}</div>
                    <div className="description">{art.description}</div>

                    <div className="info-grid">
                      <div className="info-card">
                        <div className="info-label">Highest Bid</div>
                        <div className="info-value">₹{art.highestBid || 0}</div>
                        {art.highestBidderName && (
                          <div className="highest-bidder">👑 {art.highestBidderName}</div>
                        )}
                      </div>

                      <div className="info-card">
                        <div className="info-label">Category</div>
                        <div className="info-value">{art.category || 'Art'}</div>
                      </div>

                      <div className="info-card">
                        <div className="info-label">Year</div>
                        <div className="info-value">{art.year || '2024'}</div>
                      </div>
                    </div>

                    <div className="timer-section">
                      <div className="timer-label">Time Remaining</div>
                      <div className="timer-value">{timeLeft}</div>
                    </div>
                  </div>

                  <div className="bid-section">
                    <div className="bid-input-group">
                      <input
                        type="number"
                        className="bid-input"
                        placeholder={`Bid > ${art.highestBid || 0}`}
                        id={`bid-${art.id}`}
                      />

                      <button
                        className="bid-button"
                        onClick={() => {
                          const bidValue = parseFloat(
                            document.getElementById(`bid-${art.id}`).value
                          );

                          handleBid(
                            art.id,
                            bidValue,
                            art.highestBid || 0,
                            art.auctionEndTime
                          );
                        }}
                      >
                        Place Bid
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ArtAuction;