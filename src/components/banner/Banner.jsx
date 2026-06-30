import React from "react";
import BannerImage from "../../assets/Banner.png";
import "./banner.css";

function Banner() {
  return (
    <div className="container-fluid">
      <div className="px-2 py-3">
        <img
          src={BannerImage}
          alt="banner"
          className="banner-img image-fluid w-100 rounded"
          style={{ height: 300 }}
        />
      </div>
    </div>
  );
}

export default Banner;
