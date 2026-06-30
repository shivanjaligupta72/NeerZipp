import React from "react";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";
import contactbanner from "../assets/contactbanner.png";

function Contact() {
  return (
    <>
      <Navbar />

      <div className="container-fluid p-0">
        <img
          src={contactbanner}
          alt="Contact Banner"
          className="img-fluid w-100"
          style={{
            height: "400px",
            objectFit: "cover",
          }}
        />
      </div>

      <div className="container py-5">
        <div className="row">
          <div className="col-lg-6">
            <h2 className="fw-bold mb-4">Contact Us</h2>

            <p>
              <i className="bi bi-geo-alt-fill text-primary"></i>
              <strong> Address:</strong> Vijay Nagar, Indore
            </p>

            <p>
              <i className="bi bi-telephone-fill text-primary"></i>
              <strong> Phone:</strong> +91 9876543210
            </p>

            <p>
              <i className="bi bi-envelope-fill text-primary"></i>
              <strong> Email:</strong> support@neerzipp.com
            </p>
          </div>

          <div className="col-lg-6">
            <form className="card shadow p-4">
              <h4 className="mb-3">Send Message</h4>

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Your Name"
              />

              <input
                type="email"
                className="form-control mb-3"
                placeholder="Your Email"
              />

              <textarea
                rows="5"
                className="form-control mb-3"
                placeholder="Your Message"
              ></textarea>

              <button className="btn btn-primary">Send Message</button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Contact;
