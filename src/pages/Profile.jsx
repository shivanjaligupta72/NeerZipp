import React from "react";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      <Navbar />

      <div className="container py-5">
        <div
          className="card shadow rounded-4 border-0 mx-auto"
          style={{ maxWidth: "600px" }}
        >
          <div className="card-body text-center">
            <i
              className="bi bi-person-circle text-primary"
              style={{ fontSize: "80px" }}
            ></i>

            <h3 className="mt-3">{user.name}</h3>

            <hr />

            <p>
              <strong>Email :</strong> {user.email}
            </p>

            <p>
              <strong>Mobile :</strong> {user.mobile}
            </p>

            <p>
              <strong>Role :</strong> {user.role}
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Profile;
