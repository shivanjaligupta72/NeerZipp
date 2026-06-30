import React from "react";
import AboutBanner from "../assets/AboutBanner.png";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";
function About() {
  return (
    <>
      <Navbar />
      <div className="container-fluid">
        <div className="px-2 py-3">
          <img
            src={AboutBanner}
            alt="banner"
            className="banner-img image-fluid w-100 rounded"
            style={{ height: 550, objectFit: "cover" }}
          />
        </div>
      </div>
      <div className="text-center my-3">
        <h4 className="fw-bold">Why Choose NeerZipp?</h4>
        <p className="text-muted">
          Delivering pure and safe drinking water with trust.
        </p>
      </div>
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-3 mb-3">
            <div className="card">
              <div className="card-body">
                <i className="bi bi-shield-check text-primary"></i>
                <h6>100% Pure & Safe</h6>
                <span>
                  We provide safe, hygienic and purified drinking water.
                </span>
              </div>
            </div>
          </div>

          <div className="col-lg-3 ">
            <div className="card">
              <div className="card-body">
                <i className="bi bi-truck text-primary"></i>
                <h6>Fast Delivery</h6>
                <span>Quick doorstep delivery whenever you need it.</span>
              </div>
            </div>
          </div>

          <div className="col-lg-3">
            <div className="card">
              <div className="card-body">
                <i className="bi bi-recycle text-primary"></i>
                <h6>Eco-Friendly Cans</h6>
                <span>
                  Reusable water cans that help protect the environment.
                </span>
              </div>
            </div>
          </div>

          <div className="col-lg-3 ">
            <div className="card">
              <div className="card-body">
                <i className="bi bi-hand-thumbs-up text-primary"></i>
                <h6>Quality Assured</h6>
                <span>
                  Every water can passes quality checks before delivery.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default About;
