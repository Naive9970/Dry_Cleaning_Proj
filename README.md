# 🧺 Dry Cleaning Management System (CleanPro)

A full-stack **Dry Cleaning Store Management Web App** built using **MERN Stack (MongoDB, Express, React, Node.js)**.
This project allows users to place and manage laundry orders while providing a scalable backend with authentication.

---

# 🚀 Features

### 🔐 Authentication

* User Registration
* User Login (JWT-based authentication)
* Secure password hashing

### 📦 Order Management

* Create Orders
* View Orders
* Update Order Status

### 💻 Frontend

* Built with React (Vite)
* Clean and responsive UI
* API integration with backend

---

# 🛠️ Tech Stack

### Frontend

* React.js (Vite)
* CSS

### Backend

* Node.js
* Express.js

### Database

* MongoDB (MongoDB Atlas)

### Tools

* Postman (API Testing)
* Git & GitHub

---

# 📁 Project Structure

```
dry_cleaning_proj/
│
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── orderRoutes.js
│   ├── controllers/
│   ├── middleware/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── Components/
│   │   ├── pages/
│   │   └── App.jsx
│   └── vite.config.js
│
└── README.md
```

---

# ⚙️ Installation & Setup

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/dry_cleaning_proj.git
cd dry_cleaning_proj
```

---

## 2️⃣ Backend Setup

```bash
cd backend
npm install
```

### Create `.env` file

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

### Run Backend

```bash
npm start
```

---

## 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

# 🌐 API Endpoints

## 🔐 Auth Routes

| Method | Endpoint  | Description       |
| ------ | --------- | ----------------- |
| POST   | /register | Register new user |
| POST   | /login    | Login user        |

---

## 📦 Order Routes

| Method | Endpoint    | Description    |
| ------ | ----------- | -------------- |
| POST   | /orders     | Create order   |
| GET    | /orders     | Get all orders |
| PUT    | /orders/:id | Update order   |

---

# 📡 API Testing

Use **Postman** to test APIs:

* Register User
* Login User
* Create Order
* Fetch Orders
* Update Order

---

# 🤖 AI Usage Report

## 🔧 Tools Used

* ChatGPT
* GitHub Copilot

## 💬 Sample Prompts

* "Create login and register API using Node.js and MongoDB"
* "Fix React frontend API connection issue"

## ⚠️ What AI Got Wrong

* Incorrect API logic in some responses
* Missing error handling

## ✅ Improvements Made

* Added proper validation
* Fixed backend routes
* Integrated frontend with backend correctly

## ⚖️ Trade-offs

* Skipped role-based authentication (Admin/User)
* No payment integration
* Basic UI design

---

# 🔮 Future Improvements

* 🔄 Add Redux for state management
* 🎨 Improve UI/UX design
* 🌍 Deploy (Vercel + Render)
* 🔔 Add notifications system
* 👤 Role-based authentication (Admin/User)

---

# 📸 Demo

👉 Add screenshots or Loom video here

![alt text](<Screenshot 2026-04-19 162824.png>)
![alt text](<Screenshot 2026-04-19 162809.png>)
![alt text](<Screenshot 2026-04-19 162745.png>)
![alt text](<Screenshot 2026-04-19 162510.png>)
![alt text](<Screenshot 2026-04-19 162445.png>)

---

# 👨‍💻 Author

**Nikhil**

---

# ⭐ Support

If you like this project, give it a ⭐ on GitHub!

---
