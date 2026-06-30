import { Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Home from "./pages/Home";
import Address from "./pages/Address";
import Contact from "./pages/Contact";

import Cart from "./pages/Cart";
import LoginRegister from "./pages/LoginRegister";
import AllProduct from "./pages/AllProduct";
import Order from "./pages/Order";
import About from "./pages/About";
import ProtectedRoute from "./pages/ProtectedRoute";
import Profile from "./pages/Profile";
function App() {
  return (
    <div className="bg-light">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/address"
          element={
            <ProtectedRoute>
              <Address />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
        <Route path="/loginRegister" element={<LoginRegister />} />
        <Route path="/products" element={<AllProduct />} />
        <Route
          path="/order"
          element={
            <ProtectedRoute>
              <Order />
            </ProtectedRoute>
          }
        />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}
export default App;
