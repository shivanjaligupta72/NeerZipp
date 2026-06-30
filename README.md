# 🌊 NeerZipp – Water Can Delivery System

NeerZipp is a full-stack water can delivery web application where users can register, log in, browse water can products, add products to the cart, manage their delivery address, and place orders securely.

## Features

- User Registration & Login
- JWT-based Authentication
- Protected Routes (Frontend) & Protected APIs (Backend)
- Product Listing with Stock Display
- Add to Cart / View Cart / Remove Cart Item / Cart Count
- Address Management
- Order Placement & Order Summary
- Cart Cleared Automatically After Order
- About & Contact Pages
- Responsive Navbar & UI
- Logout

## Tech Stack

**Frontend:** React.js, React Router DOM, Bootstrap 5, Axios, Bootstrap Icons

**Backend:** Node.js, Express.js

**Database:** MongoDB, Mongoose

**Authentication & Security:** JWT (JSON Web Token), bcrypt

## Folder Structure

```
NeerZipp/
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Navbar/
│   │   │   ├── Banner/
│   │   │   ├── Footer/
│   │   │   └── ProductList/
│   │   ├── pages/
│   │   │   ├── Home/
│   │   │   ├── LoginRegister/
│   │   │   ├── AllProducts/
│   │   │   ├── Cart/
│   │   │   ├── Address/
│   │   │   ├── Order/
│   │   │   ├── About/
│   │   │   ├── Contact/
│   │   │   └── Profile/
│   │   ├── services/
│   │   │   ├── userService/
│   │   │   ├── productService/
│   │   │   ├── cartService/
│   │   │   ├── addressService/
│   │   │   └── orderService/
│   │   ├── routes/
│   │   │   └── ProtectedRoute/
│   │   └── App.jsx
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── models/
│   │   ├── User
│   │   ├── Product
│   │   ├── Cart
│   │   ├── Address
│   │   └── Order
│   ├── controllers/
│   ├── middleware/
│   │   └── authMiddleware
│   ├── routes/
│   ├── uploads/
│   └── server.js
│
├── README.md
└── .gitignore
```

## Authentication Flow

1. User registers → password hashed with `bcrypt` → saved to MongoDB
2. User logs in → password verified with `bcrypt.compare()` → JWT generated
3. JWT and user info stored in `localStorage` on the frontend
4. Frontend `ProtectedRoute` checks token presence before rendering protected pages (Cart, Order)
5. Every protected API request sends the token via the `Authorization` header
6. Backend `authMiddleware` verifies the token using `jwt.verify()` before allowing access to the controller

## API Endpoints

**User**
- `POST /users/register`
- `POST /users/login`

**Products**
- `GET /products`

**Cart**
- `POST /cart`
- `GET /cart/:userId`
- `DELETE /cart/:id`
- `DELETE /cart/clear/:userId`

**Address**
- `POST /address`
- `GET /address`

**Orders**
- `POST /order`
- `GET /order/:userId`
- `DELETE /order/:id`

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB instance (local or Atlas)

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder with the following variables:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

Run the backend:

```bash
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Future Enhancements

- 🔍 Product Search
- ❤️ Wishlist
- ⭐ Product Reviews & Ratings
- 💳 Online Payment Gateway (Razorpay/Stripe)
- 📦 Order Tracking
- 👤 Edit Profile
- 📊 Admin Dashboard (Products, Orders, Users)
- 🔔 Toast Notifications
- 📱 Progressive Web App (PWA)

## License

This project is open source and available for learning purposes.
