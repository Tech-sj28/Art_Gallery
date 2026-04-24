// pages/MyArtworks.jsx
import React, { useEffect, useState } from "react";
import "../assets/css/MyArtworks.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MyArtworks = () => {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("artistToken");

  // Fetch artworks
  const fetchArtworks = async () => {
    try {
      const res = await fetch("http://localhost:5000/artworks/my", {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });
      const data = await res.json();
      setArtworks(data);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchArtworks();
  }, []);

  // Delete artwork
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this artwork?")) return;

    try {
      await fetch(`http://localhost:5000/artworks/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setArtworks(artworks.filter((art) => art.id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  // Edit handler (redirect)
  const handleEdit = (id) => {
    window.location.href = `/edit-artwork/${id}`;
  };

  if (loading) return <p className="loading">Loading artworks...</p>;

  return (
    <>
      <div className="my-artworks-container">
        <h1>My Artworks</h1>

        {artworks.length === 0 ? (
          <p>No artworks added yet.</p>
        ) : (
          <div className="artworks-grid">
            {artworks.map((art) => (
              <div className="art-card" key={art.id}>
                <img
                  src={`http://localhost:5000${art.imagePath}`}
                  alt={art.title}
                />

                <h3>{art.title}</h3>
                <p>₹{art.price}</p>

                <span className={`status ${art.status}`}>{art.status}</span>

                {/* ACTIONS */}
                <div className="actions">
                  {art.status === "pending" ? (
                    <>
                      <button
                        className="btn btn-outline-primary btn-lg me-2"
                        onClick={() => handleEdit(art.id)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-outline-danger "
                        onClick={() => handleDelete(art.id)}
                      >
                        Delete
                      </button>
                    </>
                  ) : (
                    <span className="badge bg-dark">
  🔒 View Only
</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default MyArtworks;
