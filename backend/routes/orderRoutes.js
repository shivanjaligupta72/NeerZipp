const express = require("express");
const router = express.Router();

const {
  addToOrder,
  getOrder,
  deleteOrder,
} = require("../controllers/orderController");

router.post("/", addToOrder);

router.get("/:userId", getOrder);

router.delete("/:id", deleteOrder);

module.exports = router;