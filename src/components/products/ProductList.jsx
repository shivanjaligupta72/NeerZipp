import React, { useEffect, useState } from "react";
import { getAllProducts } from "../../services/productService";
import { addToCart } from "../../services/cartService";
import "./productlist.css";

function ProductList({ title = "All Products" }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await getAllProducts();
      setProducts(res.data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        alert("Please login first.");
        return;
      }

      const cartData = {
        user: user._id,
        product: productId,
        quantity: 1,
      };

      const res = await addToCart(cartData);

      alert(res.data.message);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to add product");
    }
  };

  return (
    <div className="container py-5">
      {/* Heading */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">{title}</h2>
      </div>

      {/* Products */}
      <div className="row g-4">
        {products.length > 0 ? (
          products.map((item) => (
            <div className="col-lg-3 col-md-4 col-sm-6 col-12" key={item._id}>
              <div className="card product-card h-100 shadow-sm border-0">
                <img
                  src={`/${item.image}`}
                  alt={item.name}
                  className="card-img-top p-3 product-img"
                />

                <div className="card-body d-flex flex-column">
                  <h5 className="fw-bold">{item.name}</h5>

                  <p className="text-muted mb-1">{item.litre} Litre</p>

                  <h4 className="text-primary fw-bold">₹{item.price}</h4>

                  <p className="text-success">Stock : {item.stock}</p>

                  <p className="small text-muted">{item.description}</p>

                  <div className="mt-auto">
                    <button
                      className="btn btn-primary w-100 mb-2"
                      onClick={() => handleAddToCart(item._id)}
                    >
                      Add To Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5">
            <h4>No Products Found</h4>
            <p className="text-muted">Products will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductList;
