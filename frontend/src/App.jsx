import { Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import Login from "./Components/Login";
import Register from "./Components/Register";
import Dashboard from "./Components/Dashboard";
import OrderPage from "./Components/OrderPage";
import OrderStatusPage from "./Components/OrderStatusPage";
import ViewOrders from "./Components/ViewOrder";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/order" element={<OrderPage />} />
      <Route path="/order-status" element={<OrderStatusPage />} />
      <Route path="/view-orders" element={<ViewOrders />} />
    </Routes>
  );
}