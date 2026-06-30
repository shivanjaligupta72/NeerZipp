import React from "react";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";
import ProductList from "../components/products/ProductList";

function AllProduct() {
  return (
    <>
      <Navbar />

      <ProductList />

      <Footer />
    </>
  );
}

export default AllProduct;
