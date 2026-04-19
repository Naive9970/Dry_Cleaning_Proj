import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./OrderStatusPage.css";

const OrderStatusPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // fetch all orders
  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/orders");
      const data = await res.json();
      setOrders(data || []);
    } catch (err) {
      console.error("Error fetching orders:", err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // update status
  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(`http://localhost:5000/api/orders/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      if (res.ok) {
        alert("Status updated successfully ✅");
        fetchOrders(); // refresh
      } else {
        alert("Error updating status");
      }
    } catch (err) {
      console.error("Error updating status:", err);
      alert("Error updating status");
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      Pending: "#FF6B6B",
      Processing: "#FFA500",
      Ready: "#4ECDC4",
      Delivered: "#95E1D3",
    };
    return colors[status] || "#999";
  };

  return (
    <div className="status-page">
      <div className="status-container">
        <button className="back-btn" onClick={() => navigate("/order")}>
          ← Back to Order
        </button>

        <h2>📋 Order Status Management</h2>

        {loading ? (
          <div className="empty-message">
            <p>Loading orders...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="empty-message">
            <p>No orders found</p>
          </div>
        ) : (
          orders.map((order) => (
            <div key={order._id} className="order-card">
              <h4>Order: {order.orderId || order._id?.slice(-6)}</h4>

              <div className="order-info">
                <div className="info-item">
                  <strong>Customer</strong>
                  {order.customerName}
                </div>
                <div className="info-item">
                  <strong>Phone</strong>
                  {order.phone}
                </div>
                <div className="info-item">
                  <strong>Total</strong>
                  ₹{order.total || 0}
                </div>
                <div className="info-item">
                  <strong>Items</strong>
                  {order.items?.length || 0}
                </div>
              </div>

              <div className="status-section">
                <div className="status-label">Current Status</div>
                <select
                  className="status-select"
                  value={order.status || "Pending"}
                  onChange={(e) => updateStatus(order._id, e.target.value)}
                >
                  <option>Pending</option>
                  <option>Processing</option>
                  <option>Ready</option>
                  <option>Delivered</option>
                </select>
                <span
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(order.status) }}
                >
                  {order.status || "Pending"}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default OrderStatusPage;