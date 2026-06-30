import React from "react";

function AddProduct() {
  return (
    <>
      <div>
        <h5>Add Can</h5>
      </div>
      <div>
        <label>Name:</label>
        <input type="text" placeholder="enter name" className="form-control" />
        <label>Qty:</label>
        <input type="number" placeholder="enter qty" className="form-control" />
        <label>Price:</label>
        <input
          type="number"
          placeholder="enter price"
          className="form-control"
        />
      </div>
    </>
  );
}

export default AddProduct;
