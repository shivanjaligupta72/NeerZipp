import React from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";

function Sidebar() {
  return (
    <div
      className="bg-dark text-white p-3"
      style={{ minHeight: "100vh", width: "250px" }}
    >
      <h3 className="text-center mb-4">Admin Panel</h3>

      <ul className="nav flex-column">
        <li className="nav-item mb-3">
          <Link to="/admin" className="nav-link text-white">
            <i className="bi bi-speedometer2 me-2"></i>
            Dashboard
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link to="/manage-products" className="nav-link text-white">
            <i className="bi bi-box-seam me-2"></i>
            Manage Products
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link to="/add-product" className="nav-link text-white">
            <i className="bi bi-plus-circle me-2"></i>
            Add Product
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link to="/manage-orders" className="nav-link text-white">
            <i className="bi bi-bag-check me-2"></i>
            Manage Orders
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link to="/manage-users" className="nav-link text-white">
            <i className="bi bi-people me-2"></i>
            Manage Users
          </Link>
        </li>

        <li className="nav-item mt-5">
          <button className="btn btn-danger w-100" onClick={logout}>
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
