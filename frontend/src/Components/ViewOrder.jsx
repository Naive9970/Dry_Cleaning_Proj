import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ViewOrder.css";

const ViewOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [nameFilter, setNameFilter] = useState("");
  const [phoneFilter, setPhoneFilter] = useState("");
  const navigate = useNavigate();

  // fetch orders
  const fetchOrders = async () => {
    const res = await fetch("http://localhost:5000/api/orders");
    const data = await res.json();
    setOrders(data);
    setFilteredOrders(data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // apply filters
  useEffect(() => {
    let result = orders;

    if (statusFilter) {
      result = result.filter((o) => o.status === statusFilter);
    }

    if (nameFilter) {
      result = result.filter((o) =>
        o.customerName.toLowerCase().includes(nameFilter.toLowerCase())
      );
    }

    if (phoneFilter) {
      result = result.filter((o) =>
        o.phone.includes(phoneFilter)
      );
    }

    setFilteredOrders(result);
  }, [statusFilter, nameFilter, phoneFilter, orders]);

  return (
    <div className="view-orders-page">
      <div className="view-orders-container">
        <h2>All Orders</h2>

        {/* 🔍 Filters */}
        <div className="filters-section">
          <div className="filters-grid">
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All Status</option>
              <option>Pending</option>
              <option>Processing</option>
              <option>Ready</option>
              <option>Delivered</option>
            </select>

            <input
              placeholder="Search by Name"
              value={nameFilter}
              onChange={(e) => setNameFilter(e.target.value)}
            />

            <input
              placeholder="Search by Phone"
              value={phoneFilter}
              onChange={(e) => setPhoneFilter(e.target.value)}
            />
          </div>
        </div>

        {/* 📦 Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="empty-message">
            <p>No orders found</p>
          </div>
        ) : (
          <div className="orders-list">
            {filteredOrders.map((order) => (
              <div key={order._id} className="order-card">
                <h4>Order: {order.orderId || order._id?.slice(-6)}</h4>

                <div className="order-info-grid">
                  <div className="order-info-item">
                    <strong>Customer Name</strong>
                    {order.customerName}
                  </div>
                  <div className="order-info-item">
                    <strong>Phone</strong>
                    {order.phone}
                  </div>
                  <div className="order-info-item">
                    <strong>Total Amount</strong>
                    ₹{order.total}
                  </div>
                  <div className="order-info-item">
                    <strong>Items</strong>
                    {order.items?.length || 0}
                  </div>
                </div>

                <div
                  className={`status-display status-${
                    order.status ? order.status.toLowerCase() : "pending"
                  }`}
                >
                  Status: {order.status || "Pending"}
                </div>

                <div className="order-actions">
                  <button
                    className="check-status-btn"
                    onClick={() => navigate("/order-status")}
                  >
                    📋 Check Status
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewOrders;