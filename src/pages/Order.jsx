import React, { useEffect, useState } from "react";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";
import { useNavigate } from "react-router-dom";

import { getCart, clearCart } from "../services/cartService";
import { getAddress } from "../services/addressService";
import { addToOrder } from "../services/orderService";

import emptybox from "../assets/emptybox.png";

function Order() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [address, setAddress] = useState(null);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    fetchCart();
    fetchAddress();
  }, []);

  const fetchCart = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        navigate("/loginRegister");
        return;
      }

      const res = await getCart(user._id);

      setCartItems(res.data.cart);

      const total = res.data.cart.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0,
      );

      setTotalAmount(total);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchAddress = async () => {
    try {
      const res = await getAddress();

      const data = res.data.address;

      if (data.length > 0) {
        setAddress(data[data.length - 1]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handlePlaceOrder = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const orderData = {
        user: user._id,
        address: address._id,
        products: cartItems.map((item) => ({
          product: item.product._id,
          quantity: item.quantity,
        })),
        totalAmount,
      };

      const res = await addToOrder(orderData);

      await clearCart(user._id);

      alert(res.data.message);

      navigate("/");
    } catch (error) {
      console.log(error);

      alert(error.response?.data?.message || "Failed to place order");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container py-5">
        {cartItems.length === 0 ? (
          <div className="text-center py-5">
            <img
              src={emptybox}
              alt="Empty Order"
              style={{
                width: "250px",
              }}
            />

            <h3 className="fw-bold mt-4">No Products Found</h3>

            <p className="text-muted">
              Your cart is empty. Please add products before placing an order.
            </p>

            <button
              className="btn btn-primary"
              onClick={() => navigate("/products")}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-center fw-bold  mb-5">Order Summary</h2>

            <div className="row g-4">
              {/* LEFT SECTION */}

              <div className="col-lg-8">
                {/* Address */}

                {address && (
                  <div className="card shadow-sm border-0 rounded-4 mb-4">
                    <div className="card-body">
                      <h4 className="fw-bold  mb-4">
                        <i className="bi bi-geo-alt-fill me-2"></i>
                        Delivery Address
                      </h4>

                      <h5 className="fw-bold">{address.name}</h5>

                      <p>
                        <i className="bi bi-telephone-fill me-2"></i>

                        {address.mobile}
                      </p>

                      <p className="mb-1">
                        {address.houseNo}, {address.street}
                      </p>

                      <p className="mb-1">
                        {address.area}, {address.city}
                      </p>

                      <p>
                        {address.state} - {address.pincode}
                      </p>
                    </div>
                  </div>
                )}

                {/* Products */}

                <div className="card shadow-sm border-0 rounded-4">
                  <div className="card-body">
                    <h4 className="fw-bold  mb-4">
                      <i className="bi bi-cart-fill me-2"></i>
                      Ordered Products
                    </h4>

                    <div className="table-responsive">
                      <table className="table align-middle table-hover">
                        <thead className="table-primary">
                          <tr>
                            <th>Product</th>

                            <th>Quantity</th>

                            <th>Price</th>

                            <th>Total</th>
                          </tr>
                        </thead>

                        <tbody>
                          {cartItems.map((item) => (
                            <tr key={item._id}>
                              <td>
                                <div className="d-flex align-items-center">
                                  <img
                                    src={`/${item.product.image}`}
                                    alt={item.product.name}
                                    width="70"
                                    height="70"
                                    className="rounded shadow-sm me-3"
                                  />

                                  <div>
                                    <h6 className="mb-0 fw-bold">
                                      {item.product.name}
                                    </h6>

                                    <small className="text-muted">
                                      {item.product.litre} Litre
                                    </small>
                                  </div>
                                </div>
                              </td>

                              <td>
                                <span className="badge bg-dark fs-6">
                                  {item.quantity}
                                </span>
                              </td>

                              <td>₹{item.product.price}</td>

                              <td className="fw-bold text-success">
                                ₹{item.product.price * item.quantity}
                              </td>
                            </tr>
                          ))}{" "}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT SECTION */}

              <div className="col-lg-4">
                <div className="card shadow border-0 rounded-4">
                  <div className="card-body">
                    <h4 className="fw-bold  mb-4">
                      <i className="bi bi-credit-card-fill me-2"></i>
                      Payment Summary
                    </h4>

                    <div className="d-flex justify-content-between mb-3">
                      <span>Subtotal</span>
                      <strong>₹{totalAmount}</strong>
                    </div>

                    <div className="d-flex justify-content-between mb-3">
                      <span>Delivery Charge</span>
                      <span className="text-success fw-bold">FREE</span>
                    </div>

                    <div className="d-flex justify-content-between mb-3">
                      <span>GST</span>
                      <span>₹0</span>
                    </div>

                    <hr />

                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h5 className="fw-bold">Total Amount</h5>

                      <h3 className="fw-bold text-success">₹{totalAmount}</h3>
                    </div>

                    <button
                      className="btn btn-success w-100 py-3 fw-bold"
                      onClick={handlePlaceOrder}
                    >
                      <i className="bi bi-check-circle-fill me-2"></i>
                      Place Order
                    </button>

                    <hr />

                    <div className="mt-4">
                      <p>
                        <i className="bi bi-truck text-primary me-2"></i>
                        Free Delivery
                      </p>

                      <p>
                        <i className="bi bi-shield-check text-success me-2"></i>
                        100% Secure Checkout
                      </p>

                      <p>
                        <i className="bi bi-cash text-warning me-2"></i>
                        Cash On Delivery Available
                      </p>

                      <p>
                        <i className="bi bi-clock-history text-primary me-2"></i>
                        Estimated Delivery: 30-45 Minutes
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      <Footer />
    </>
  );
}

export default Order;
