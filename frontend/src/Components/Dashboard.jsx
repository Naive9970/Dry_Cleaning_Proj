import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Dashboard.module.css";

const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // fetch orders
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

  // 📊 Calculations
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);

  const statusCount = {
    Pending: 0,
    Processing: 0,
    Ready: 0,
    Delivered: 0,
  };

  orders.forEach((order) => {
    const status = order.status || "Pending";
    statusCount[status] = (statusCount[status] || 0) + 1;
  });

  const getStatusColor = (status) => {
    const colors = {
      Pending: "#FF6B6B",
      Processing: "#FFA500",
      Ready: "#4ECDC4",
      Delivered: "#95E1D3",
    };
    return colors[status] || "#999";
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Dashboard</h1>
          <p className={styles.subtitle}>Welcome to CleanPro Management</p>
        </div>
        <button className={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>

      {loading ? (
        <div className={styles.loadingContainer}>
          <p>Loading orders...</p>
        </div>
      ) : (
        <>
          {/* Summary Cards */}
          <div className={styles.cardsGrid}>
            <div className={styles.card}>
              <div className={styles.cardIcon} style={{ backgroundColor: "#3498db" }}>
                📦
              </div>
              <div className={styles.cardContent}>
                <p className={styles.cardLabel}>Total Orders</p>
                <h2 className={styles.cardValue}>{totalOrders}</h2>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardIcon} style={{ backgroundColor: "#2ecc71" }}>
                💰
              </div>
              <div className={styles.cardContent}>
                <p className={styles.cardLabel}>Total Revenue</p>
                <h2 className={styles.cardValue}>₹{totalRevenue.toLocaleString("en-IN")}</h2>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardIcon} style={{ backgroundColor: "#e74c3c" }}>
                ⏳
              </div>
              <div className={styles.cardContent}>
                <p className={styles.cardLabel}>Pending</p>
                <h2 className={styles.cardValue}>{statusCount.Pending}</h2>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardIcon} style={{ backgroundColor: "#f39c12" }}>
                ⚙️
              </div>
              <div className={styles.cardContent}>
                <p className={styles.cardLabel}>Processing</p>
                <h2 className={styles.cardValue}>{statusCount.Processing}</h2>
              </div>
            </div>
          </div>

          {/* Status Breakdown */}
          {/* Temporarily hidden */}

          {/* Recent Orders */}
          {/* Temporarily hidden */}

          {/* Quick Actions */}
          <div className={styles.quickActions}>
            <button className={styles.actionBtn} onClick={() => navigate("/order")}>
              ➕ Place Order
            </button>
            <button className={styles.actionBtn} onClick={fetchOrders}>
              🔄 Refresh
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;