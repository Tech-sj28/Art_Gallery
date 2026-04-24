import React, { useEffect, useState } from "react";
import "../assets/css/MyOrders.css";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/myorders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // 👉 Mark Delivered
  const markDelivered = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await fetch(`http://localhost:5000/delivered/${id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("✅ Marked as delivered");
      fetchOrders();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="orders-container">
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order.id}>
            <h3>{order.artworkTitle}</h3>
            <p>₹{order.totalAmount}</p>

            {/* STATUS LOGIC */}
            {order.status === "Waiting for dispatch" && (
              <p className="status waiting">
                ⏳ Your order is not dispatched yet
              </p>
            )}

            {order.status === "Dispatched" && (
              <>
                <p className="status dispatched">
                  🚚 Your order has been dispatched
                </p>
                <p className="tracking">
                  📦 Tracking ID: TRK{order.id}XYZ  
                  <br />
                  📅 Expected delivery: 3-4 days
                </p>

                <button
                  className="delivered-btn"
                  onClick={() => markDelivered(order.id)}
                >
                  Mark as Delivered
                </button>
              </>
            )}

            {order.status === "Delivered" && (
              <p className="status delivered">
                ✅ Order Delivered Successfully
              </p>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default MyOrders;