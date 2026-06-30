const Address = require("../models/Address")
const addAddress = async (req, res) => {
  try {
    const address = await Address.create(req.body);

    res.status(201).json({
      message: "Address Saved Successfully",
      address,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const getAddress = async (req, res) => {
  try {
    const address = await Address.find();

    res.status(200).json({
      address,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateAddress = async (req, res) => {
  try {
    const address = await Address.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Address Updated Successfully",
      address,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Address
const deleteAddress = async (req, res) => {
  try {
    await Address.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Address Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addAddress,
  getAddress,
  updateAddress,
  deleteAddress,
};