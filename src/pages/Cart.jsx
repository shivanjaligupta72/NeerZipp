import React, { useEffect, useState } from "react";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";
import { getCart, deleteCart } from "../services/cartService";
import { useNavigate } from "react-router-dom";
import emptybox from "../assets/emptybox.png";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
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
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteCart(id);
      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Your Cart is Empty");
      return;
    }

    navigate("/address");
  };

  const total = cartItems.reduce((sum, item) => {
    return sum + item.product.price * item.quantity;
  }, 0);

  return (
    <>
      <Navbar />

      <div className="container py-5">
        <h2 className="mb-4">My Cart</h2>

        {cartItems.length === 0 ? (
          <div className="text-center py-5">
            <img
              src={emptybox}
              alt="Empty Cart"
              style={{
                width: "250px",
                marginBottom: "20px",
              }}
            />
            <h3>Your Cart is Empty</h3>

            <button
              className="btn btn-primary mt-3"
              onClick={() => navigate("/products")}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <table className="table table-bordered align-middle">
              <thead className="table-primary">
                <tr>
                  <th>Image</th>
                  <th>Product</th>
                  <th>Litre</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {cartItems.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <img
                        src={`/${item.product.image}`}
                        alt={item.product.name}
                        width="70"
                      />
                    </td>

                    <td>{item.product.name}</td>

                    <td>{item.product.litre} L</td>

                    <td>₹{item.product.price}</td>

                    <td>{item.quantity}</td>

                    <td>₹{item.product.price * item.quantity}</td>

                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(item._id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="d-flex justify-content-between align-items-center mt-4">
              <h3>Total : ₹{total}</h3>

              <button className="btn btn-success" onClick={handleCheckout}>
                Proceed To Checkout
              </button>
            </div>
          </>
        )}
      </div>

      <Footer />
    </>
  );
}

export default Cart;
