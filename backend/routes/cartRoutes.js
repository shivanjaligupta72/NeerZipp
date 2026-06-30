const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const {
  addToCart,
  getCart,
  deleteCart,
  clearCart,
} = require("../controllers/cartController");


router.post("/",authMiddleware, addToCart);
router.delete("/clear/:userId",authMiddleware, clearCart);

router.get("/:userId",authMiddleware,authMiddleware, getCart);
router.delete("/:id", deleteCart);

module.exports = router;