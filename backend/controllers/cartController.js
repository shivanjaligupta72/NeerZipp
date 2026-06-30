const Cart = require("../models/Cart");

// Add To Cart
const addToCart = async (req, res) => {
  try {
    const { user, product, quantity } = req.body;

    // Check if product already exists in cart
    const existingCart = await Cart.findOne({ user, product });

    if (existingCart) {
      existingCart.quantity += quantity || 1;
      await existingCart.save();

      return res.status(200).json({
        message: "Cart Updated Successfully",
        cart: existingCart,
      });
    }

    const cart = await Cart.create({
      user,
      product,
      quantity,
    });

    res.status(201).json({
      message: "Product Added To Cart",
      cart,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Logged-in User Cart
const getCart = async (req, res) => {
  try {
    const userId = req.params.userId;

    const cart = await Cart.find({ user: userId })
      .populate("user")
      .populate("product");

    res.status(200).json({
      cart,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Single Cart Item
const deleteCart = async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Cart Item Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Clear Cart
const clearCart = async (req, res) => {
  try {
    const userId = req.params.userId;

    await Cart.deleteMany({ user: userId });

    res.status(200).json({
      message: "Cart Cleared Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addToCart,
  getCart,
  deleteCart,
  clearCart,
};