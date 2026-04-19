import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./OrderPage.css";

const OrderPage = () => {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [items, setItems] = useState([
    { garment: "Shirt", quantity: 1, price: 0 },
  ]);
  const [submittedOrder, setSubmittedOrder] = useState(null);
  const navigate = useNavigate();

  const handleChange = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const addItem = () => {
    setItems([...items, { garment: "Shirt", quantity: 1, price: 0 }]);
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const getTotal = () => {
    return items.reduce(
      (sum, item) => sum + item.quantity * item.price,
      0
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const orderData = {
      orderId: "ORD-" + Date.now(),
      customerName,
      phone,
      items,
      total: getTotal(),
    };

    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();

      console.log(data);
      alert("Order Saved ✅");

      setSubmittedOrder(orderData);
    } catch (err) {
      console.error(err);
      alert("Error ❌");
    }
  };

  return (
    <div className="order-page">
      <div className="order-container">
        <div className="order-header">
          <h2>Dry Cleaning Order</h2>
          <button className="back-btn" onClick={() => navigate("/dashboard")}>
            ← Back
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Customer Details */}
          <div className="form-group">
            <label>Customer Name</label>
            <input
              type="text"
              placeholder="Enter customer name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          {/* Items Section */}
          <div className="items-section">
            <h3>Order Items</h3>

            {items.map((item, index) => (
              <div key={index} className="item-row">
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <select
                    value={item.garment}
                    onChange={(e) =>
                      handleChange(index, "garment", e.target.value)
                    }
                  >
                    <option>Shirt</option>
                    <option>Pant</option>
                    <option>Saree</option>
                    <option>Jacket</option>
                    <option>Dress</option>
                  </select>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <input
                    type="number"
                    min="1"
                    placeholder="Qty"
                    value={item.quantity}
                    onChange={(e) =>
                      handleChange(index, "quantity", Number(e.target.value))
                    }
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <input
                    type="number"
                    min="0"
                    placeholder="Price"
                    value={item.price}
                    onChange={(e) =>
                      handleChange(index, "price", Number(e.target.value))
                    }
                  />
                </div>

                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => removeItem(index)}
                  title="Remove item"
                >
                  ✕
                </button>
              </div>
            ))}

            <button type="button" className="add-item-btn" onClick={addItem}>
              + Add Item
            </button>
          </div>

          {/* Total Section */}
          <div className="total-section">
            <h3>Total: ₹{getTotal().toFixed(2)}</h3>
          </div>

          {/* Place Order Button */}
          <button type="submit" className="place-order-btn">
            Place Order
          </button>
        </form>

        {/* Success Message */}
        {submittedOrder && (
          <div className="success-message">
            <h3>✅ Order Placed Successfully!</h3>
            <div className="order-details">
              <p>
                <strong>Order ID:</strong> {submittedOrder.orderId}
              </p>
              <p>
                <strong>Customer:</strong> {submittedOrder.customerName}
              </p>
              <p>
                <strong>Phone:</strong> {submittedOrder.phone}
              </p>
              <p>
                <strong>Items:</strong> {submittedOrder.items.length}
              </p>
              <p>
                <strong>Total Amount:</strong> ₹
                {submittedOrder.total.toFixed(2)}
              </p>
            </div>
          </div>
        )}

        {/* Navigation Button */}
        <div style={{ marginTop: "24px", textAlign: "center" }}>
          <button
            type="button"
            className="view-status-btn"
            onClick={() => navigate("/order-status")}
          >
            📋 View Order Status
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;