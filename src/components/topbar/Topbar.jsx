import React from "react";

function TopBar() {
  return (
    <div
      className="d-flex justify-content-between px-4 py-1 text-white"
      style={{
        backgroundColor: "#0F2D52",
        fontSize: "12px",
      }}
    >
      <span>Free Delivery on Orders Above ₹199</span>

      <div className="d-flex gap-3">
        <span>Help & Support</span>
        <span>Download App</span>
      </div>
    </div>
  );
}

export default TopBar;
