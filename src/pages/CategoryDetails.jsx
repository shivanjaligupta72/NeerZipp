import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";

function CategoryDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/categories/${id}`);
      setProduct(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = cart.find((item) => item._id === product._id);

    if (existingProduct) {
      existingProduct.qty += qty;
    } else {
      cart.push({
        ...product,
        qty: qty,
        price: getPrice(),
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added To Cart");

    navigate("/cart");
  };
  const getPrice = () => {
    if (!product) return 0;

    switch (product.litre) {
      case 20:
        return 35;
      case 15:
        return 25;
      case 10:
        return 20;
      case 5:
        return 15;
      case 1:
        return 10;

      default:
        return 0;
    }
  };

  if (!product) {
    return (
      <div className="container text-center py-5">
        <h4>Loading...</h4>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <div className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-5">
            <div className="card border-0 shadow-sm p-4 text-center">
              <img
                src={`/${product.image}`}
                alt={product.name}
                className="img-fluid"
                style={{
                  maxHeight: "450px",
                  objectFit: "contain",
                }}
              />
            </div>

            <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
              <button
                className="btn btn-outline-primary"
                onClick={() => qty > 1 && setQty(qty - 1)}
              >
                -
              </button>

              <span className="fw-bold fs-4">{qty}</span>

              <button
                className="btn btn-outline-primary"
                onClick={() => setQty(qty + 1)}
              >
                +
              </button>
            </div>

            <div className="d-flex justify-content-center gap-3 mt-4">
              <button
                className="btn btn-outline-primary px-4"
                onClick={handleAddToCart}
              >
                Add To Cart
              </button>

              <button className="btn btn-primary px-4">Buy Now</button>
            </div>
          </div>

          <div className="col-lg-7">
            <h1 className="fw-bold mb-3">{product.name}</h1>

            <p className="text-muted mb-2">Capacity: {product.litre} Litre</p>

            <h2 className="text-primary fw-bold">₹{getPrice() * qty}</h2>

            <p className="text-muted">
              ₹{getPrice()} per can × {qty}
            </p>

            <hr />

            <p className="fs-5 text-secondary">{product.description}</p>

            <div className="row mt-5 g-3">
              <div className="col-md-4">
                <div className="card border-0 shadow-sm p-3 text-center">
                  🚚
                  <p className="mb-0 mt-2">Fast Delivery</p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card border-0 shadow-sm p-3 text-center">
                  💧
                  <p className="mb-0 mt-2">Pure Water</p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card border-0 shadow-sm p-3 text-center">
                  🔒
                  <p className="mb-0 mt-2">Secure Payment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default CategoryDetails;
