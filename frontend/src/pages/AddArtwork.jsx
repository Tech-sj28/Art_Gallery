// pages/AddArtwork.jsx
import React, { useState, useCallback } from 'react';
import '../assets/css/AddArtwork.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useDropzone } from 'react-dropzone';

const AddArtwork = () => {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: '',
    medium: '',
    dimensions: '',
    year: '',
    description: '',
    featured: false,
    forSale: true,
    submittedBy: 'user_' + Math.random().toString(36).substr(2, 9)
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    { value: 'abstract', label: 'Abstract', icon: '🎨' },
    { value: 'landscape', label: 'Landscape', icon: '🌄' },
    { value: 'portrait', label: 'Portrait', icon: '👤' },
    { value: 'modern', label: 'Modern', icon: '✨' },
    { value: 'classic', label: 'Classic', icon: '🏛️' },
    { value: 'digital', label: 'Digital Art', icon: '💻' },
    { value: 'watercolor', label: 'Watercolor', icon: '💧' },
    { value: 'oilpainting', label: 'Oil Painting', icon: '🖌️' },
    { value: 'sculpture', label: 'Sculpture', icon: '🗿' },
    { value: 'photography', label: 'Photography', icon: '📷' }
  ];

  const mediums = [
    'Oil on Canvas', 'Acrylic on Canvas', 'Watercolor', 'Digital Art',
    'Charcoal', 'Pencil Sketch', 'Mixed Media', 'Sculpture', 'Photography',
    'Print', 'Ink', 'Pastel'
  ];

  // Dropzone
  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be less than 5MB');
      return;
    }

    setSelectedImage(file);

    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp'] }
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedImage) {
      setSubmitStatus({ type: 'error', message: 'Please select an image' });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    const submitData = new FormData();
    submitData.append('image', selectedImage);
    Object.keys(formData).forEach((key) => submitData.append(key, formData[key]));

    // Get token from localStorage (adjust if your token is stored elsewhere)
    const token = localStorage.getItem('artistToken');
    console.log(token)
    try {
      const response = await fetch('http://localhost:5000/artworks', {
        method: 'POST',
        body: submitData,
        headers: {
          Authorization: token ? `Bearer ${token}` : ''
        }
      });
      const data = await response.json();

      if (data.success) {
        setSubmitStatus({ type: 'success', message: 'Artwork submitted successfully!' });
        setFormData({ ...formData, title: '', price: '', category: '', medium: '', dimensions: '', year: '', description: '' });
        setSelectedImage(null);
        setImagePreview(null);
      }  
      else {
        setSubmitStatus({ type: 'error', message: data.message });
      }
    } catch (err) {
      console.log(err)
      setSubmitStatus({ type: 'error', message: 'Server error' });
    }

    setIsSubmitting(false);
  };

  return (
    <>
 
      <div className="add-artwork-container">
        <div className="bg-shape bg-shape-1"></div>
        <div className="bg-shape bg-shape-2"></div>
        <div className="bg-shape bg-shape-3"></div>

        <div className="add-artwork-wrapper">
          <div className="add-artwork-header">
            <h1>Add Your Artwork</h1>
            <p>Share your creativity with the world.</p>
            <div className="status-badge">Pending Approval System</div>
          </div>

          {submitStatus && (
            <div className={`status-message ${submitStatus.type}`}>
              <p>{submitStatus.message}</p>
            </div>
          )}

          <form className="artwork-form" onSubmit={handleSubmit}>
            <div className="form-grid">

              {/* Left Column - Image Dropzone */}
              <div className="form-column">
                <div className="image-upload-section">
                  <label className="form-label">Artwork Image *</label>
                  <div
                    {...getRootProps()}
                    className={`image-upload-area ${isDragActive ? 'drag-active' : ''}`}
                  >
                    <input {...getInputProps()} />
                    {imagePreview ? (
                      <div className="image-preview">
                        <img src={imagePreview} alt="Preview" />
                        <button
                          type="button"
                          className="remove-image"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedImage(null);
                            setImagePreview(null);
                          }}
                        >
                          ×
                        </button>
                      </div>
                    ) : (
                      <div className="upload-placeholder">
                        <span className="upload-icon">📸</span>
                        <p>{isDragActive ? 'Drop the image here...' : 'Drag & drop or click to upload'}</p>
                        <small>JPG, PNG, GIF, WEBP up to 5MB</small>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column - Styled Inputs */}
              <div className="form-column">
                <div className="form-group">
                  <label className="form-label">Artwork Title *</label>
                  <input
                    type="text"
                    name="title"
                    className="form-control"
                    placeholder="e.g., Starry Night"
                    value={formData.title}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Price (₹) *</label>
                  <input
                    type="number"
                    name="price"
                    className="form-control"
                    placeholder="0.00"
                    step="0.01"
                    value={formData.price}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Category *</label>
                  <select
                    name="category"
                    className="form-control"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.icon} {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Medium *</label>
                  <select
                    name="medium"
                    className="form-control"
                    value={formData.medium}
                    onChange={handleChange}
                  >
                    <option value="">Select medium</option>
                    {mediums.map((med) => (
                      <option key={med} value={med}>{med}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Dimensions *</label>
                  <input
                    type="text"
                    name="dimensions"
                    className="form-control"
                    placeholder="e.g., 24 x 36 inches"
                    value={formData.dimensions}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Year Created *</label>
                  <input
                    type="number"
                    name="year"
                    className="form-control"
                    placeholder="2024"
                    value={formData.year}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Description *</label>
                  <textarea
                    name="description"
                    className="form-control"
                    rows="4"
                    placeholder="Describe your artwork..."
                    value={formData.description}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : 'Submit Artwork'}
                </button>
              </div>

            </div>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AddArtwork;