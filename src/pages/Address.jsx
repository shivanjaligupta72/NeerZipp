import React, { useState } from "react";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";
import { useNavigate } from "react-router-dom";
import { addAddress } from "../services/addressService";

function Address() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [address, setAddress] = useState({
    fullName: user?.name || "",
    mobile: user?.mobile || "",
    houseNo: "",
    street: "",
    area: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const addressData = {
        user: user._id,
        name: address.fullName,
        mobile: address.mobile,
        houseNo: address.houseNo,
        street: address.street,
        area: address.area,
        city: address.city,
        state: address.state,
        pincode: address.pincode,
      };

      const res = await addAddress(addressData);

      alert(res.data.message);

      navigate("/order");
    } catch (error) {
      console.log(error);

      alert(error.response?.data?.message || "Failed to save address");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow border-0 p-4 rounded-4">
              <h2 className="text-center mb-4 fw-bold">Delivery Address</h2>

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3 text-start">
                    <label>Full Name</label>

                    <input
                      type="text"
                      className="form-control"
                      name="fullName"
                      value={address.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3 text-start">
                    <label>Mobile</label>

                    <input
                      type="text"
                      className="form-control"
                      name="mobile"
                      value={address.mobile}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3 text-start">
                    <label>House No.</label>

                    <input
                      type="text"
                      className="form-control"
                      name="houseNo"
                      value={address.houseNo}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3 text-start">
                    <label>Street</label>

                    <input
                      type="text"
                      className="form-control"
                      name="street"
                      value={address.street}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3 text-start">
                    <label>Area</label>

                    <input
                      type="text"
                      className="form-control"
                      name="area"
                      value={address.area}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3 text-start">
                    <label>City</label>

                    <input
                      type="text"
                      className="form-control"
                      name="city"
                      value={address.city}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3 text-start">
                    <label>State</label>

                    <input
                      type="text"
                      className="form-control"
                      name="state"
                      value={address.state}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3 text-start">
                    <label>Pincode</label>

                    <input
                      type="text"
                      className="form-control"
                      name="pincode"
                      value={address.pincode}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary w-100 mt-3">
                  Save Address & Continue
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Address;
