import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../assets/css/EditArtwork.css"; // ✅ Only CSS imported

const EditArtwork = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const token = localStorage.getItem("artistToken");

  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    medium: "",
    dimensions: "",
    year: "",
    description: ""
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ LOAD DATA (GET ONLY)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`http://localhost:5000/artworks/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await res.json();

        setForm({
          title: data.title || "",
          price: data.price || "",
          category: data.category || "",
          medium: data.medium || "",
          dimensions: data.dimensions || "",
          year: data.year || "",
          description: data.description || ""
        });

      } catch (err) {
        console.log(err);
      }

      setLoading(false);
    };

    fetchData();
  }, [id]);

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // ✅ UPDATE (PUT) - NO VALIDATION, sends only changed fields
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    // Only send fields that have values (allow partial updates)
    Object.keys(form).forEach((key) => {
      if (form[key] !== "") {
        formData.append(key, form[key]);
      }
    });

    if (image) {
      formData.append("image", image);
    }

    try {
      const res = await fetch(`http://localhost:5000/artworks/${id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      });

      const data = await res.json();

      if (data.success) {
        alert("Updated successfully");
        navigate("/MyArtworks");
      } else {
        alert(data.message || "Update failed");
      }
    } catch (err) {
      console.log(err);
      alert("Server error");
    }
  };

  if (loading) return (
    <div className="edit-artwork-container">
      <div className="loading-state">
        <div className="loading-spinner"></div>
        <p>Loading artwork details...</p>
      </div>
    </div>
  );

  return (
    <div className="edit-artwork-container">
      <div className="bg-shape bg-shape-1"></div>
      <div className="bg-shape bg-shape-2"></div>
      
      <div className="edit-wrapper">
        <div className="edit-header">
          <h2>Edit Artwork</h2>
          <p>Update your artwork details - Only fill fields you want to change</p>
        </div>

        <div className="edit-card">
          <div className="card-header">
            <h3>Artwork Information</h3>
          </div>

          <div className="form-body">
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">
                    <span className="label-icon">🖼️</span>
                    Title
                  </label>
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Enter artwork title"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <span className="label-icon">💰</span>
                    Price
                  </label>
                  <input
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="Enter price"
                    type="number"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <span className="label-icon">📁</span>
                    Category
                  </label>
                  <input
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    placeholder="e.g., Abstract, Landscape"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <span className="label-icon">🎨</span>
                    Medium
                  </label>
                  <input
                    name="medium"
                    value={form.medium}
                    onChange={handleChange}
                    placeholder="e.g., Oil on Canvas"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <span className="label-icon">📏</span>
                    Dimensions
                  </label>
                  <input
                    name="dimensions"
                    value={form.dimensions}
                    onChange={handleChange}
                    placeholder="e.g., 24 x 36 inches"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <span className="label-icon">📅</span>
                    Year
                  </label>
                  <input
                    name="year"
                    value={form.year}
                    onChange={handleChange}
                    placeholder="e.g., 2024"
                    type="number"
                    className="form-input"
                  />
                </div>

                <div className="full-width">
                  <label className="form-label">
                    <span className="label-icon">📝</span>
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Describe your artwork..."
                    className="form-textarea"
                    rows="4"
                  />
                </div>

                <div className="full-width">
                  <label className="form-label">
                    <span className="label-icon">📸</span>
                    Update Image
                  </label>
                  <div className="file-upload-area" onClick={() => document.getElementById('fileInput').click()}>
                    <div className="file-upload-icon">🖼️</div>
                    <div className="file-upload-text">Click to upload new image</div>
                    <div className="file-upload-hint">JPG, PNG, GIF up to 5MB</div>
                    <input
                      id="fileInput"
                      type="file"
                      className="file-input"
                      onChange={(e) => setImage(e.target.files[0])}
                    />
                  </div>
                  {image && (
                    <div className="current-image">
                      <span className="current-image-label">New image selected:</span>
                      <span>{image.name}</span>
                    </div>
                  )}
                </div>
              </div>

              <button type="submit" className="submit-btn">
                Update Artwork
                <span className="btn-icon">→</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditArtwork;