import React, { useEffect, useState } from "react";
import  "../assets/css/Allbidwinhistory.css" // Add this import

const Allbidwinhistory = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true); // Optional: add loading state

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/auctionwinhistory", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const result = await res.json();
      setData(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // group by artwork
  const groupedData = data.reduce((acc, item) => {
    if (!acc[item.artworkId]) {
      acc[item.artworkId] = {
        title: item.title,
        artistName: item.artistName,
        bids: [],
        winnerName: item.winnerName,
        winningBid: item.winningBid,
        isEnded: item.isEnded,
      };
    }

    if (item.bidderName) {
      acc[item.artworkId].bids.push({
        bidderName: item.bidderName,
        bidAmount: item.bidAmount,
      });
    }

    return acc;
  }, {});

  // Calculate stats
  const totalArtworks = Object.values(groupedData).length;
  const endedAuctions = Object.values(groupedData).filter(art => art.isEnded).length;
  const activeAuctions = totalArtworks - endedAuctions;

  return (
    <div className="auction-history-container">
      <div className="page-header">
        <h2>Auction History</h2>
        <p>View all completed and active auctions with bid details</p>
      </div>

      <div className="stats-summary">
        <div className="stat-badge">
          <span>🖼️</span>
          <span>Total Artworks: {totalArtworks}</span>
        </div>
        <div className="stat-badge">
          <span>🏆</span>
          <span>Completed: {endedAuctions}</span>
        </div>
        <div className="stat-badge">
          <span>⏳</span>
          <span>Active: {activeAuctions}</span>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading auction history...</p>
        </div>
      ) : Object.values(groupedData).length === 0 ? (
        <div className="empty-state">
          <h3>No Auction History</h3>
          <p>No auctions have been completed or started yet.</p>
        </div>
      ) : (
        <div className="cards-grid">
          {Object.values(groupedData).map((art, index) => (
            <div key={index} className="auction-card">
              <div className="card-header">
                <h3>{art.title}</h3>
                <div className="artist-info">{art.artistName}</div>
                <div className={`status-badge-card ${art.isEnded ? 'status-ended' : 'status-active'}`}>
                  {art.isEnded ? 'Auction Ended' : 'Auction Active'}
                </div>
              </div>

              <div className="card-body">
                <div className="bids-section">
                  <h4>Bid History</h4>
                  {art.bids.length > 0 ? (
                    <div className="bids-list">
                      {art.bids.map((bid, i) => (
                        <div key={i} className="bid-item">
                          <div className="bidder-name">{bid.bidderName}</div>
                          <div className="bid-amount">{bid.bidAmount}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="no-bids">No bids placed for this artwork</div>
                  )}
                </div>

                {art.isEnded ? (
                  <div className="winner-section">
                    <p>
                      <span className="winner-name">Winner: {art.winnerName || 'No winner'}</span>
                      <span className="winner-amount">
                        Winning Bid: ₹{art.winningBid || 0}
                      </span>
                    </p>
                  </div>
                ) : (
                  <div className="active-section">
                    <p>Auction is still active - Bidding in progress!</p>
                  </div>
                )}
              </div>

              <div className="card-footer">
                <div className="bid-count">
                  {art.bids.length} {art.bids.length === 1 ? 'Bid' : 'Bids'} placed
                </div>
              
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Allbidwinhistory;