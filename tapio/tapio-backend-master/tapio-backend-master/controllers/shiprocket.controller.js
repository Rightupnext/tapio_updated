const axios = require("axios");
const { getShiprocketToken } = require("../config/ShiprocketToken");

exports.calculateShippingRate = async (req, res) => {
  try {
    const {
      pickup_pincode,
      delivery_pincode,
      weight,
      length,
      breadth,
      height,
      order_value,
      cod,
    } = req.body;

    if (
      !pickup_pincode ||
      !delivery_pincode ||
      !weight ||
      !order_value
    ) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const token = await getShiprocketToken();

    const response = await axios.get(
      "https://apiv2.shiprocket.in/v1/external/courier/serviceability",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          pickup_postcode: pickup_pincode,
          delivery_postcode: delivery_pincode,
          weight,
          length,
          breadth,
          height,
          cod,
          declared_value: order_value,
        },
      }
    );

    res.status(200).json({
      success: true,
      data: response.data.data.available_courier_companies,
    });
  } catch (error) {
    console.error(
      "Shiprocket Error:",
      error.response?.data || error.message
    );

    res.status(500).json({
      success: false,
      message: "Failed to calculate shipping",
    });
  }
};
