import React from "react";
import FooterLogo from "../../assets/FooterLogo.png";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div
      className="container-fluid   py-5"
      style={{ backgroundColor: "#0F2D52" }}
    >
      <div className="container ">
        <div className="row  align-items-start">
          <div className="col-lg-4">
            <img
              src={FooterLogo}
              alt="logo"
              style={{ width: "220px", marginLeft: "auto" }}
              className="image-fluid  "
            />
            <p
              className="mt-4 text-start me-4"
              style={{
                color: "#cbd5e1",
                lineHeight: "1.8",
                fontSize: "18px",
                maxWidth: "320px",
              }}
            >
              Pure Water. Pure Life. Delivering safe, healthy and eco-friendly
              water cans right to your doorstep.
            </p>
            <div className="d-flex gap-5 mt-4">
              <a href="#" className="text-white fs-4">
                <i className="bi bi-facebook"></i>
              </a>

              <a href="#" className="text-white fs-4">
                <i className="bi bi-instagram"></i>
              </a>

              <a href="#" className="text-white fs-4">
                <i className="bi bi-linkedin"></i>
              </a>

              <a href="#" className="text-white fs-4">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>
          <div className="col-lg-2 text-white ">
            <h6
              className="fw-bold mb-4 text-start"
              style={{ backgroundColor: "#0F2D52" }}
            >
              QUICK LINKS
            </h6>

            <div className="d-flex flex-column gap-3 align-items-start ">
              <Link to="/" className="text-decoration-none text-white">
                Home
              </Link>

              <Link
                to="/allProduct"
                className="text-decoration-none text-white"
              >
                All Products
              </Link>

              <Link to="/offers" className="text-decoration-none text-white">
                Track Order
              </Link>

              <Link to="/contact" className="text-decoration-none text-white">
                Contact Us
              </Link>

              <Link to="/about" className="text-decoration-none text-white">
                About
              </Link>
            </div>
          </div>

          <div className="col-lg-3 text-white">
            <h6 className="fw-bold mb-4 text-start">SUPPORT</h6>
            <div className="d-flex flex-column align-items-start gap-3 ">
              <Link to="/faq" className="text-decoration-none text-white">
                FAQ
              </Link>

              <Link
                to="/privacyPolicy"
                className="text-decoration-none text-white"
              >
                Privacy Policy
              </Link>

              <Link
                to="/termsAndConditions"
                className="text-decoration-none text-white"
              >
                Terms & Conditions
              </Link>

              <Link
                to="/refundPolicy"
                className="text-decoration-none text-white"
              >
                Refund Policy
              </Link>

              <Link
                to="/deliveryInfo"
                className="text-decoration-none text-white"
              >
                Delivery Info
              </Link>
            </div>
          </div>

          <div className="col-lg-3 text-white">
            <h6 className="fw-bold mb-4 text-start">Contact Us</h6>

            <div className="d-flex flex-column gap-3 text-start">
              <div className="d-flex align-items-start gap-2">
                <i className="bi bi-geo-alt-fill text-info"></i>
                <span>Indore, Madhya Pradesh, India</span>
              </div>

              <div className="d-flex align-items-center gap-2">
                <i className="bi bi-telephone-fill text-info"></i>
                <span>+91 98765 43210</span>
              </div>

              <div className="d-flex align-items-center gap-2">
                <i className="bi bi-envelope-fill text-info"></i>
                <span>support@neerzipp.com</span>
              </div>

              <div className="d-flex align-items-center gap-2">
                <i className="bi bi-clock-fill text-info"></i>
                <span>Mon–Sat: 7 AM – 9 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr className="border-secondary my-4" />

      <div className="d-flex justify-content-between align-items-center gap-3 flex-wrap text-light">
        <p className="mb-0">© 2026 NeerZipp. All Rights Reserved.</p>

        <div className="d-flex gap-4">
          <span>💧 100% Pure Water</span>
          <span>🌱 Eco Friendly</span>
          <span>🚚 Fast Delivery</span>
        </div>
      </div>
    </div>
  );
}

export default Footer;
