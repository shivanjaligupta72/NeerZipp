import React, { useEffect, useState } from "react";
import axios from "axios";
import "./category.css";

import { useNavigate } from "react-router-dom";
function Category() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const res = await axios.get("http://localhost:5000/categories");

    setCategories(res.data);
  };

  return (
    <div className="container-fluid mt-2 mb-3">
      <h4 className="text-start ms-5 fw-bold mb-3">Shop by Category</h4>
      <div className="card  shadow-sm border-0 p-4">
        <div className="d-flex justify-content-center gap-5 flex-wrap">
          {categories.map((item) => (
            <div key={item._id} className="text-center">
              <div
                className="category-circle"
                onClick={() => navigate(`/category/${item._id}`)}
                style={{ Cursor: "pointer" }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="category-img "
                  width="55"
                  height="70"
                />
              </div>

              <p className="mt-2 small fw-semibold">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Category;
