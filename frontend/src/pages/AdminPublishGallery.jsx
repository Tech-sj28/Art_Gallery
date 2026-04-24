import React, { useEffect, useState } from "react";

const AdminPublishGallery = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchWinners();
  }, []);

  const fetchWinners = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/adminwinners", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await res.json();
      setData(result);
    } catch (err) {
      console.error(err);
    }
  };

  const handlePublish = async (id) => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        `http://localhost:5000/adminpublishart/${id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await res.json();

      alert(result.message);
      fetchWinners();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <h2>🏆 Winning Artworks</h2>

      <div className="row">
        {data.map((item) => (
          <div key={item.id} className="col-md-4 mb-4">
            <div className="card p-3">
              <img
                src={`http://localhost:5000${item.imagePath}`}
                alt={item.title}
                className="card-img-top"
              />

              <h5>{item.title}</h5>

              <p>🎨 Artist: {item.artistName}</p>
              <p>🏆 Winner: {item.winnerName}</p>
              <p>💰 Amount: ₹{item.winningBid}</p>

              {item.isPublished ? (
                <button className="btn btn-success" disabled>
                  Published ✅
                </button>
              ) : (
                <button
                  className="btn btn-primary"
                  onClick={() => handlePublish(item.id)}
                >
                  Publish to Gallery
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminPublishGallery;