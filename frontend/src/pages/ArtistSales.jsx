import React, { useEffect, useState } from "react";
import "../assets/css/ArtistSales.css";

const ArtistSales = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    try {
      const token = localStorage.getItem("artistToken");

      const res = await fetch("http://localhost:5000/artistsales", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      setSales(data);
    } catch (err) {
      console.error(err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const totalEarnings = sales.reduce(
    (sum, item) => sum + (item.winningBid || 0),
    0
  );

  const totalArtworks = sales.length;

  const approveDelivery = async (artworkId) => {
    try {
      const token = localStorage.getItem("artistToken");

      const res = await fetch(
        `http://localhost:5000/approve-delivery/${artworkId}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      alert("Approved for delivery!");
      fetchSales();
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  const dispatchOrder = async (item) => {
    try {
      if (!item.isApproved) {
        alert("First approve the artwork!");
        return;
      }

      if (item.status === "Dispatched") {
        alert("Already dispatched 🚚");
        return;
      }

      const token = localStorage.getItem("artistToken");

      const res = await fetch(
        `http://localhost:5000/dispatch-order/${item.orderId}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      alert("Order Dispatched 🚚");
      fetchSales();
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <div className="artist-sales-container">
      <div className="sales-header">
        <h2>My Sold Artworks</h2>
        <p>Track your successful sales and earnings</p>
      </div>

      {sales.length > 0 && (
        <div className="stats-summary">
          <div className="stat-card">
            <span className="stat-number">{totalArtworks}</span>
            <span className="stat-label">Artworks Sold</span>
          </div>
          <div className="stat-card">
            <span className="stat-number currency">
              {totalEarnings.toLocaleString()}
            </span>
            <span className="stat-label">Total Earnings</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">⭐</span>
            <span className="stat-label">Completed Sales</span>
          </div>
        </div>
      )}

      {loading ? (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading your sales history...</p>
        </div>
      ) : sales.length === 0 ? (
        <div className="empty-state">
          <h3>No Sales Yet</h3>
          <p>Your sold artworks will appear here once you make a sale.</p>
        </div>
      ) : (
        <div className="sales-grid">
          {sales.map((item, index) => (
            <div key={index} className="sales-card">
              <div className="card-image-container">
                <img
                  src={`http://localhost:5000${item.imagePath}`}
                  alt={item.title}
                  className="sales-image"
                />
                <div className="sold-badge">Sold!</div>
                <div className="price-tag">₹{item.winningBid || 0}</div>
              </div>

              <div className="card-content">
                <h3 className="artwork-title">{item.title}</h3>

                <div className="buyer-info">
                  <div className="buyer-name">
                    {item.buyerName || "Anonymous Buyer"}
                  </div>
                </div>

                <div className="price-section">
                  <div className="price-amount">
                    ₹{item.winningBid || 0}
                  </div>
                </div>

                <div className="sale-date">
                  Sold on {new Date().toLocaleDateString()}
                </div>

                <div className="card-footer">
                  {/* APPROVE BUTTON */}
                  <button
                    className="view-details-btn"
                    onClick={() => approveDelivery(item.artworkId)}
                    disabled={item.isApproved}
                  >
                    {item.isApproved
                      ? "Approved ✅"
                      : "Approve for delivery"}
                  </button>

                  {/* DELIVERY / DISPATCH STATUS */}
                  {item.status === "Delivered" ? (
                    <span style={{ marginLeft: "10px", color: "green", fontWeight: "bold" }}>
                      Delivered ✅
                    </span>
                  ) : item.isApproved ? (
                    item.status === "Dispatched" ? (
                      <span style={{ marginLeft: "10px", color: "orange", fontWeight: "bold" }}>
                        Dispatched 🚚
                      </span>
                    ) : (
                      <button
  className="btn btn-secondary btn-sm ms-2"
  onClick={() => dispatchOrder(item)}
  disabled={item.status === "Dispatched"}
>
  {item.status === "Dispatched" ? "Dispatched" : "Dispatch"}
</button>
                    )
                  ) : null}

               
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ArtistSales;