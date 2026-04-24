import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import "../assets/css/PreviewOrder.css";

const PreviewOrder = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  // Fallback: use localStorage if page refreshed
  const orderState = state || JSON.parse(localStorage.getItem("previewOrder"));

  // Helper function to clean text from HTML entities
  const cleanText = (text) => {
    if (!text) return "";
    return String(text)
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&([a-z]+);/gi, "");
  };

  // Helper function to format price
  const formatPrice = (price) => {
    const num = Number(price);
    if (isNaN(num)) return "0";
    return num.toLocaleString('en-IN');
  };

  // Professional PDF Invoice Generator
  const generateInvoice = (orderId, data) => {
    const doc = new jsPDF({ unit: "mm", format: "A4" });
    
    // Page border
    doc.setDrawColor(102, 126, 234);
    doc.setLineWidth(0.5);
    doc.rect(10, 10, 190, 277);
    
    // Header
    doc.setFillColor(102, 126, 234);
    doc.rect(10, 10, 190, 40, "F");
    
    // Logo and Title
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("ART GALLERY", 20, 35);
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12);
    doc.text("TAX INVOICE", 165, 35);
    
    // Invoice Details
    doc.setTextColor(100, 100, 100);
    doc.setFontSize(10);
    doc.text(`Invoice No: INV-${orderId}`, 150, 50);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 150, 57);
    
    // Bill To Section
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0, 0, 0);
    doc.text("BILL TO:", 20, 70);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Name: ${cleanText(data.recipientName)}`, 20, 80);
    doc.text(`Address: ${cleanText(data.houseNumber)}, ${cleanText(data.landmark || "")}, ${cleanText(data.city)}`, 20, 87);
    doc.text(`${cleanText(data.state)} - ${cleanText(data.pinCode)}`, 20, 94);
    doc.text(`Contact: ${cleanText(data.contactNumber)}`, 20, 101);
    
    // Artwork Details
    doc.setFont("helvetica", "bold");
    doc.text("ARTWORK DETAILS:", 20, 120);
    
    doc.setFont("helvetica", "normal");
    doc.text("Artwork Title:", 20, 130);
    doc.setFont("helvetica", "bold");
    doc.text(cleanText(data.artworkTitle), 70, 130);
    
    doc.setFont("helvetica", "normal");
    doc.text("Payment Method:", 20, 140);
    doc.setFont("helvetica", "bold");
    doc.text(cleanText(data.paymentMethod || "COD"), 70, 140);
    
    doc.setFont("helvetica", "normal");
    doc.text("Order Status:", 20, 150);
    doc.setFont("helvetica", "bold");
    doc.text("Confirmed", 70, 150);
    
    // Charges Table
    let yPos = 170;
    doc.setFont("helvetica", "bold");
    doc.text("CHARGES SUMMARY:", 20, yPos);
    yPos += 10;
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    
    // Artwork Price
    doc.text("Artwork Price:", 20, yPos);
    doc.text(`₹ ${formatPrice(data.charges.artworkPrice)}`, 160, yPos, { align: "right" });
    yPos += 8;
    
    // Delivery Charges
    doc.text("Delivery Charges:", 20, yPos);
    doc.text(`₹ ${formatPrice(data.charges.deliveryCharge)}`, 160, yPos, { align: "right" });
    yPos += 8;
    
    // Handling Fee
    doc.text("Handling Fee:", 20, yPos);
    doc.text(`₹ ${formatPrice(data.charges.handlingFee)}`, 160, yPos, { align: "right" });
    yPos += 8;
    
    // Insurance Fee (if exists)
    if (data.charges.insuranceFee > 0) {
      doc.text("Insurance Fee:", 20, yPos);
      doc.text(`₹ ${formatPrice(data.charges.insuranceFee)}`, 160, yPos, { align: "right" });
      yPos += 8;
    }
    
    // Tax
    doc.text("Tax (12% GST):", 20, yPos);
    doc.text(`₹ ${formatPrice(data.charges.tax)}`, 160, yPos, { align: "right" });
    yPos += 12;
    
    // Total Line
    doc.setDrawColor(200, 200, 200);
    doc.line(20, yPos - 5, 190, yPos - 5);
    
    // Total Amount
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("TOTAL AMOUNT:", 20, yPos);
    doc.text(`₹ ${formatPrice(data.totalAmount)}`, 160, yPos, { align: "right" });
    
    // Footer
    const finalY = yPos + 20;
    doc.setDrawColor(200, 200, 200);
    doc.line(20, finalY, 190, finalY);
    
    doc.setFontSize(9);
    doc.setTextColor(150, 150, 150);
    doc.setFont("helvetica", "normal");
    doc.text("Thank you for shopping with Art Gallery!", 105, finalY + 10, { align: "center" });
    doc.text("This is a computer generated invoice.", 105, finalY + 17, { align: "center" });
    
    // Save PDF
    doc.save(`Invoice_ArtGallery_${orderId}.pdf`);
  };

  const handlePlaceOrder = async () => {
    try {
      const token = localStorage.getItem("token");

      const orderData = {
        ...orderState,
        paymentMethod: orderState.paymentMethod || "COD",
        paymentStatus: orderState.paymentMethod === "Online" ? "Paid" : "Pending",
      };

      const res = await fetch("http://localhost:5000/placeorder", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      localStorage.setItem("previewOrder", JSON.stringify(orderData));

      alert("✅ Your order has been placed!");
      generateInvoice(data.orderId, orderData);

      navigate("/Myorders");
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  if (!orderState) {
    return (
      <div className="preview-container">
        <div className="preview-wrapper">
          <div className="error-card">
            <div className="error-icon">⚠️</div>
            <h3>Error: No order data found</h3>
            <p>Please go back and try again.</p>
            <button className="back-btn" onClick={() => navigate(-1)}>
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="preview-container">
      <div className="bg-shape bg-shape-1"></div>
      <div className="bg-shape bg-shape-2"></div>
      
      <div className="preview-wrapper">
        <div className="preview-header">
          <h2>Order Preview</h2>
          <p>Review your order details before confirmation</p>
        </div>

        <div className="preview-card">
          {/* Artwork Section */}
          <div className="card-section">
            <div className="section-title">
              <span>🖼️</span>
              <span>Artwork Details</span>
            </div>
            <div className="artwork-row">
              <span className="artwork-title">{orderState.artworkTitle}</span>
              <span className="artwork-price">₹{formatPrice(orderState.charges.artworkPrice)}</span>
            </div>
          </div>

          {/* Delivery Information */}
          <div className="card-section">
            <div className="section-title">
              <span>📍</span>
              <span>Delivery Information</span>
            </div>
            <div className="info-grid">
              <div className="info-item">
                <div className="info-icon">👤</div>
                <div className="info-content">
                  <div className="info-label">Recipient Name</div>
                  <div className="info-value">{orderState.recipientName}</div>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">📞</div>
                <div className="info-content">
                  <div className="info-label">Contact Number</div>
                  <div className="info-value">{orderState.contactNumber}</div>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">🏠</div>
                <div className="info-content">
                  <div className="info-label">House/Flat No</div>
                  <div className="info-value">{orderState.houseNumber}</div>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">📍</div>
                <div className="info-content">
                  <div className="info-label">Landmark</div>
                  <div className="info-value">{orderState.landmark || "Not specified"}</div>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">🏙️</div>
                <div className="info-content">
                  <div className="info-label">City</div>
                  <div className="info-value">{orderState.city}</div>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">🗺️</div>
                <div className="info-content">
                  <div className="info-label">State & PIN Code</div>
                  <div className="info-value">{orderState.state} - {orderState.pinCode}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="card-section">
            <div className="section-title">
              <span>💳</span>
              <span>Payment Method</span>
            </div>
            <div className="payment-badge">
              <span>{orderState.paymentMethod === "COD" ? "💵" : "💳"}</span>
              <span>{orderState.paymentMethod === "COD" ? "Cash on Delivery" : "Online Payment"}</span>
            </div>
          </div>

          {/* Billing Summary */}
          <div className="card-section">
            <div className="section-title">
              <span>💰</span>
              <span>Billing Summary</span>
            </div>
            <table className="charges-table">
              <tbody>
                <tr>
                  <td>Artwork Price</td>
                  <td>₹{formatPrice(orderState.charges.artworkPrice)}</td>
                </tr>
                <tr>
                  <td>Delivery Charges</td>
                  <td>₹{formatPrice(orderState.charges.deliveryCharge)}</td>
                </tr>
                <tr>
                  <td>Handling Fee</td>
                  <td>₹{formatPrice(orderState.charges.handlingFee)}</td>
                </tr>
                {orderState.charges.insuranceFee > 0 && (
                  <tr>
                    <td>Insurance Fee</td>
                    <td>₹{formatPrice(orderState.charges.insuranceFee)}</td>
                  </tr>
                )}
                <tr>
                  <td>Tax (12% GST)</td>
                  <td>₹{formatPrice(orderState.charges.tax)}</td>
                </tr>
                <tr className="total-row">
                  <td><strong>Total Amount</strong></td>
                  <td><strong>₹{formatPrice(orderState.totalAmount)}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <button className="confirm-btn" onClick={handlePlaceOrder}>
          Confirm & Place Order
          <span className="btn-icon">→</span>
        </button>
      </div>
    </div>
  );
};

export default PreviewOrder;