import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import "../assets/css/OnlinePayment.css";

const OnlinePayment = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div className="online-payment-container">
        <div className="payment-wrapper">
          <div className="error-card">
            <div className="error-icon">⚠️</div>
            <h3>No order data found</h3>
            <p>Please go back and try again.</p>
            <button className="pay-btn" onClick={() => navigate(-1)}>
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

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

  // Professional PDF Invoice Generator for Online Payment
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
    doc.text("PAYMENT INVOICE", 155, 35);
    
    // Invoice Details
    doc.setTextColor(100, 100, 100);
    doc.setFontSize(10);
    doc.text(`Invoice No: INV-${orderId}`, 150, 50);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 150, 57);
    doc.text(`Payment Mode: ONLINE`, 150, 64);
    doc.text(`Payment Status: PAID`, 150, 71);
    
    // Bill To Section
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0, 0, 0);
    doc.text("BILL TO:", 20, 90);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Name: ${cleanText(data.recipientName)}`, 20, 100);
    doc.text(`Address: ${cleanText(data.houseNumber)}, ${cleanText(data.landmark || "")}, ${cleanText(data.city)}`, 20, 107);
    doc.text(`${cleanText(data.state)} - ${cleanText(data.pinCode)}`, 20, 114);
    doc.text(`Contact: ${cleanText(data.contactNumber)}`, 20, 121);
    
    // Artwork Details
    doc.setFont("helvetica", "bold");
    doc.text("ARTWORK DETAILS:", 20, 140);
    
    doc.setFont("helvetica", "normal");
    doc.text("Artwork Title:", 20, 150);
    doc.setFont("helvetica", "bold");
    doc.text(cleanText(data.artworkTitle), 70, 150);
    
    doc.setFont("helvetica", "normal");
    doc.text("Payment Method:", 20, 158);
    doc.setFont("helvetica", "bold");
    doc.text("ONLINE PAYMENT", 70, 158);
    
    doc.setFont("helvetica", "normal");
    doc.text("Order Status:", 20, 166);
    doc.setFont("helvetica", "bold");
    doc.text("Confirmed & Paid", 70, 166);
    
    // Charges Table
    let yPos = 185;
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
    
    // Payment Confirmation Stamp
    doc.setFontSize(14);
    doc.setTextColor(76, 175, 80);
    doc.setFont("helvetica", "bold");
    doc.text("✓ PAID", 155, 240);
    
    doc.setFontSize(9);
    doc.setTextColor(76, 175, 80);
    doc.text("Payment Confirmed", 155, 248);
    
    // Footer
    const finalY = yPos + 20;
    doc.setDrawColor(200, 200, 200);
    doc.line(20, finalY, 190, finalY);
    
    doc.setFontSize(9);
    doc.setTextColor(150, 150, 150);
    doc.setFont("helvetica", "normal");
    doc.text("Thank you for shopping with Art Gallery!", 105, finalY + 10, { align: "center" });
    doc.text("This is a computer generated payment receipt.", 105, finalY + 17, { align: "center" });
    
    // Save PDF
    doc.save(`Payment_Receipt_ArtGallery_${orderId}.pdf`);
  };

  const handlePay = async () => {
    try {
      const token = localStorage.getItem("token");

      // Add paymentMethod and status for online payment
      const orderData = {
        ...state,
        paymentMethod: "Online",
        paymentStatus: "Paid",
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

      // PDF invoice
      generateInvoice(data.orderId, orderData);

      alert("✅ Payment successful! Your order has been placed.");
      navigate("/myorders");
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <div className="online-payment-container">
      <div className="bg-shape bg-shape-1"></div>
      <div className="bg-shape bg-shape-2"></div>
      
      <div className="payment-wrapper">
        <div className="payment-header">
          <h2>Online Payment</h2>
          <p>Complete your purchase securely</p>
        </div>

        <div className="payment-grid">
          {/* Order Summary Card */}
          <div className="payment-card">
            <div className="card-title">
              <span>🖼️</span>
              <span>Order Summary</span>
            </div>
            <div className="card-content">
              <div className="artwork-info">
                <span className="artwork-title">{state.artworkTitle}</span>
                <span className="total-amount">{state.totalAmount}</span>
              </div>
            </div>
          </div>

          {/* Delivery Address Card */}
          <div className="payment-card">
            <div className="card-title">
              <span>📍</span>
              <span>Delivery Address</span>
            </div>
            <div className="card-content">
              <p className="address-text"><strong>{state.recipientName}</strong></p>
              <p className="address-text">{state.houseNumber}, {state.landmark}</p>
              <p className="address-text">{state.city}, {state.state} - {state.pinCode}</p>
              <p className="address-text">📞 {state.contactNumber}</p>
            </div>
          </div>

          {/* Charges Breakdown Card */}
          <div className="payment-card">
            <div className="card-title">
              <span>💰</span>
              <span>Charges Breakdown</span>
            </div>
            <div className="card-content">
              <div className="charges-list">
                <div className="charge-row">
                  <span className="charge-label">Artwork Price</span>
                  <span className="charge-value">₹{formatPrice(state.charges.artworkPrice)}</span>
                </div>
                <div className="charge-row">
                  <span className="charge-label">Delivery Charges</span>
                  <span className="charge-value">₹{formatPrice(state.charges.deliveryCharge)}</span>
                </div>
                <div className="charge-row">
                  <span className="charge-label">Handling Fee</span>
                  <span className="charge-value">₹{formatPrice(state.charges.handlingFee)}</span>
                </div>
                {state.charges.insuranceFee > 0 && (
                  <div className="charge-row">
                    <span className="charge-label">Insurance Fee</span>
                    <span className="charge-value">₹{formatPrice(state.charges.insuranceFee)}</span>
                  </div>
                )}
                <div className="charge-row">
                  <span className="charge-label">Tax (12% GST)</span>
                  <span className="charge-value">₹{formatPrice(state.charges.tax)}</span>
                </div>
                <div className="total-row">
                  <span className="total-label">Total Amount</span>
                  <span className="total-value">₹{formatPrice(state.totalAmount)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* QR Code Card */}
          <div className="payment-card">
            <div className="card-title">
              <span>📱</span>
              <span>Scan & Pay</span>
            </div>
            <div className="card-content qr-section">
              <div className="qr-code">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?data=PAYMENT_LINK&size=150x150"
                  alt="QR Code"
                />
              </div>
              <p className="qr-text">Scan QR code to complete payment</p>
              <div className="payment-methods">
                <span className="payment-method-icon">💳 Credit Card</span>
                <span className="payment-method-icon">🏦 Net Banking</span>
                <span className="payment-method-icon">📱 UPI</span>
                <span className="payment-method-icon">💵 Wallet</span>
              </div>
            </div>
          </div>
        </div>

        <button className="pay-btn" onClick={handlePay}>
          Pay & Place Order
          <span className="btn-icon">→</span>
        </button>
      </div>
    </div>
  );
};

export default OnlinePayment;