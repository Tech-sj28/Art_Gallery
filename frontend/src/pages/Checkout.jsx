import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../assets/css/Checkout.css"; // Add this import

const Checkout = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  // Address fields
  const [recipientName, setRecipientName] = useState("");
  const [houseNumber, setHouseNumber] = useState("");
  const [landmark, setLandmark] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [contactNumber, setContactNumber] = useState("");

  const [paymentMethod, setPaymentMethod] = useState("COD");

  // Billing calculation
  const artworkPrice = state?.winningBid || 0;
  const deliveryCharge = 300 + Math.round(artworkPrice * 0.02);
  const handlingFee = Math.round(artworkPrice * 0.05);
  const insuranceFee =
    artworkPrice > 10000 ? Math.round(artworkPrice * 0.03) : 0;
  const tax = Math.round(
    (artworkPrice + deliveryCharge + handlingFee + insuranceFee) * 0.12
  );
  const totalAmount =
    artworkPrice + deliveryCharge + handlingFee + insuranceFee + tax;

  const handleConfirm = () => {
    // Validate address
    if (
      !recipientName ||
      !houseNumber ||
      !city ||
      !stateName ||
      !pinCode ||
      !contactNumber
    ) {
      alert("Please fill all required address fields");
      return;
    }

    const orderData = {
      artworkId: state.artworkId,
      artworkTitle: state.title,
      recipientName,
      houseNumber,
      landmark,
      city,
      state: stateName,
      pinCode,
      contactNumber,
      paymentMethod,
      totalAmount,
      charges: {
        artworkPrice,
        deliveryCharge,
        handlingFee,
        insuranceFee,
        tax,
      },
    };

    // Redirect based on payment method
    if (paymentMethod === "COD") {
      navigate("/preview-order", { state: orderData });
    } else {
      navigate("/online-payment", { state: orderData });
    }
  };

  return (
    <div className="checkout-container">
      <div className="bg-shape bg-shape-1"></div>
      <div className="bg-shape bg-shape-2"></div>
      
      <div className="checkout-wrapper">
        <div className="checkout-header">
          <h2>Checkout</h2>
          <p>Complete your purchase securely</p>
        </div>

        {/* Artwork Billing */}
        <div className="checkout-card">
          <div className="card-title">
            <span>🖼️</span>
            <span>Artwork Details</span>
          </div>
          <div className="artwork-info">
            <span className="artwork-title">{state?.title}</span>
            <span className="artwork-price">{artworkPrice}</span>
          </div>
        </div>

        {/* Delivery Address */}
        <div className="checkout-card">
          <div className="card-title">
            <span>📍</span>
            <span>Delivery Address</span>
          </div>
          
          <div className="form-group">
            <label className="form-label">
              <span className="label-icon">👤</span>
              Recipient Name *
            </label>
            <input
              type="text"
              className="form-input"
              placeholder="Full name"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
            />
          </div>

          <div className="address-grid">
            <div className="form-group">
              <label className="form-label">House / Flat No *</label>
              <input
                type="text"
                className="form-input"
                placeholder="House/Flat number"
                value={houseNumber}
                onChange={(e) => setHouseNumber(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Landmark / Area</label>
              <input
                type="text"
                className="form-input"
                placeholder="Landmark or area"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
              />
            </div>
          </div>

          <div className="address-grid">
            <div className="form-group">
              <label className="form-label">City *</label>
              <input
                type="text"
                className="form-input"
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">State *</label>
              <input
                type="text"
                className="form-input"
                placeholder="State"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
              />
            </div>
          </div>

          <div className="address-grid">
            <div className="form-group">
              <label className="form-label">PIN Code *</label>
              <input
                type="number"
                className="form-input"
                placeholder="Postal code"
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Contact Number *</label>
              <input
                type="tel"
                className="form-input"
                placeholder="Mobile number"
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="checkout-card">
          <div className="card-title">
            <span>💳</span>
            <span>Payment Method</span>
          </div>
          
          <div className="payment-options">
            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="COD"
                checked={paymentMethod === "COD"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <div className="payment-label">
                <span>💵</span>
                <span>Cash on Delivery</span>
              </div>
            </label>
            
            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="ONLINE"
                checked={paymentMethod === "ONLINE"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <div className="payment-label">
                <span>💳</span>
                <span>Online Payment</span>
              </div>
            </label>
          </div>
        </div>

        {/* Billing Summary */}
        <div className="checkout-card">
          <div className="card-title">
            <span>💰</span>
            <span>Billing Details</span>
          </div>
          
          <div className="summary-row">
            <span className="summary-label">Artwork Price</span>
            <span className="summary-value">{artworkPrice}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Delivery Charges</span>
            <span className="summary-value">{deliveryCharge}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Handling Fee</span>
            <span className="summary-value">{handlingFee}</span>
          </div>
          {insuranceFee > 0 && (
            <div className="summary-row">
              <span className="summary-label">Insurance Fee</span>
              <span className="summary-value">{insuranceFee}</span>
            </div>
          )}
          <div className="summary-row">
            <span className="summary-label">Tax (12% GST)</span>
            <span className="summary-value">{tax}</span>
          </div>
          
          <div className="summary-total">
            <span className="summary-label">Total Amount</span>
            <span className="summary-value">{totalAmount}</span>
          </div>
        </div>

        <button className="confirm-btn" onClick={handleConfirm}>
          Confirm Order
          <span className="btn-icon">→</span>
        </button>
      </div>
    </div>
  );
};

export default Checkout;