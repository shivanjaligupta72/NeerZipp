import React from "react";
import Sidebar from "./Sidebar";

function Dashboard() {
  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-lg-2 p-0">
          <Sidebar />
        </div>

        <div className="col-lg-10 bg-light p-4">
          <h2 className="mb-4 fw-bold">Admin Dashboard</h2>

          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="card shadow border-0">
                <div className="card-body text-center">
                  <h5>Total Users</h5>
                  <h2 className="text-primary">0</h2>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="card shadow border-0">
                <div className="card-body text-center">
                  <h5>Total Products</h5>
                  <h2 className="text-success">0</h2>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="card shadow border-0">
                <div className="card-body text-center">
                  <h5>Total Orders</h5>
                  <h2 className="text-danger">0</h2>
                </div>
              </div>
            </div>
          </div>

          <div className="card shadow border-0 mt-5">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Recent Orders</h5>
            </div>

            <div className="card-body">
              <table className="table table-bordered table-hover">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Customer</th>
                    <th>Product</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td colSpan="6" className="text-center">
                      No Orders Found
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
