import React from "react";
import Navbar from "../components/navbar/Navbar";
import Banner from "../components/banner/Banner";
import Topbar from "../components/topbar/Topbar";
import ProductList from "../components/products/ProductList";
import Footer from "../components/footer/Footer";
function Home() {
  return (
    <div>
      <Topbar />
      <Navbar />
      <Banner />
      <ProductList />
      <Footer />
    </div>
  );
}

export default Home;
