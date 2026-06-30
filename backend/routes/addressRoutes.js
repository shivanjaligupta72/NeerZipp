const express = require("express");
const router = express.Router();

const {
  addAddress,
  getAddress,
  updateAddress,
  deleteAddress,
} = require("../controllers/addressController");

// Add Address
router.post("/", addAddress);

// Get All Addresses
router.get("/", getAddress);


// Update Address
router.put("/:id", updateAddress);

// Delete Address
router.delete("/:id", deleteAddress);

module.exports = router;