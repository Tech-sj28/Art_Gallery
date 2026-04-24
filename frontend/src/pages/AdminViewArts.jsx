import React, { useEffect, useState } from "react";
import "../assets/css/AdminViewArts.css";

const AdminViewArts = () => {
  const [artworks, setArtworks] = useState([]);
  const [token, setToken] = useState("");

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    console.log(savedToken);
    if (!savedToken) {
      alert("Admin token not found. Please login.");
      return;
    }
    setToken(savedToken);
    fetchArtworks(savedToken);
  }, []);

  const fetchArtworks = async (authToken) => {
    try {
      const res = await fetch("http://localhost:5000/artworks", {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (!res.ok) throw new Error("Failed to fetch artworks");
      const data = await res.json();
      setArtworks(data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch artworks. Make sure you are admin.");
    }
  };

  const handleStatusChange = async (artworkId, newStatus) => {
    try {
      const res = await fetch(
        `http://localhost:5000/artworks/${artworkId}/status`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: newStatus }),
        },
      );
      if (!res.ok) throw new Error("Failed to update status");
      fetchArtworks(token);
    } catch (err) {
      console.error(err);
      alert("Failed to update status.");
    }
  };

  const handleSetAuctionTime = async (artworkId, auctionEndTime) => {
    try {
      const res = await fetch(
        `http://localhost:5000/artworks/${artworkId}/auction`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ auctionEndTime }),
        },
      );
      if (!res.ok) throw new Error("Failed to set auction time");
      fetchArtworks(token);
    } catch (err) {
      console.error(err);
      alert("Failed to set auction end time.");
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "pending":
        return "status-pending";
      case "approved":
        return "status-approved";
      case "rejected":
        return "status-rejected";
      default:
        return "";
    }
  };

  console.log(artworks);
  const formatLocalDateTime = (date) => {
    if (!date) return "";
    const d = new Date(date);

    const pad = (n) => String(n).padStart(2, "0");

    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };
  return (
    <div className="admin-container">
      <h1>All View Arts</h1>
      <div className="table-wrapper">
        <table className="artworks-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Artist</th>
              <th>Price</th>
              <th>Category</th>
              <th>Medium</th>
              <th>Dimensions</th>
              <th>Year</th>
              <th>Description</th>
              {/* <th>Status</th> */}
              <th>Auction End Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {artworks.map((art) => (
              <tr key={art.id}>
                <td>
                  <img
                    src={`http://localhost:5000${art.imagePath}`}
                    alt={art.title}
                    title={art.title}
                  />
                </td>
                <td>
                  <strong>{art.title}</strong>
                </td>
                <td>{art.artistName || art.submittedBy}</td>
                <td>${art.price}</td>
                <td>
                  <span className="category-badge">{art.category}</span>
                </td>
                <td>
                  <span className="medium-badge">{art.medium}</span>
                </td>
                <td>{art.dimensions}</td>
                <td>{art.year}</td>
                <td title={art.description}>
                  {art.description.length > 50
                    ? art.description.substring(0, 50) + "..."
                    : art.description}
                </td>
                {/* <td>
                  <span
                    className={`status-badge ${getStatusClass(art.status)}`}
                  >
                    {art.status}
                  </span>
                </td> */}
                <td>
                  {/* <input
                    type="datetime-local"
                    value={art.auctionEndTime || ""}
                    onChange={(e) => handleSetAuctionTime(art.id, e.target.value)}
                  /> */}
                  <input
                    type="datetime-local"
                    value={formatLocalDateTime(art.auctionEndTime)}
                    onChange={(e) =>
                      handleSetAuctionTime(art.id, e.target.value)
                    }
                  />
                </td>
                <td>
                  {art.status === "pending" && (
                    <>
                      <button
                        className="btn-approve"
                        onClick={() => handleStatusChange(art.id, "approved")}
                      >
                        Approve
                      </button>
                      <button
                        className="btn-reject"
                        onClick={() => handleStatusChange(art.id, "rejected")}
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {artworks.length === 0 && (
          <div className="empty-state">No artworks found</div>
        )}
      </div>
    </div>
  );
};

export default AdminViewArts;
