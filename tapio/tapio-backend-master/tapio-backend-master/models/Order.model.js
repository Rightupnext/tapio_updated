// models/Order.model.js
const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true,
      index: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    role: {
      type: String,
      enum: ["customer", "wholesale"],
      required: true,
    },

    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        design: {
          cardColor: String,
          qrColor: String,
          txtColor: String,

          title: String,
          subtitle: String,
          details: String,

          qrUrl: String,

          frontLogoPos: {
            x: Number,
            y: Number,
          },
          frontLogoScale: Number,

          backLogoPos: {
            x: Number,
            y: Number,
          },
          backLogoScale: Number,

          // ✅ FILE PATHS
          frontImage: String,
          backImage: String,
          frontLogo: String,
          backLogo: String,
        },
        name: String, // snapshot (safe even if product deleted)
        unit: String,

        quantity: {
          type: Number,
          required: true,
        },

        price: {
          basePrice: Number,
          discount: Number,
          finalPrice: Number,
        },
        userDetails: {
          name: String,
          phone: String,
          designation: String,
          company: String,
          email: String,
          logo: String,
        },
        qrUrl: {
          type: String,
          default: "https://tapio.cards",
        },
        route: {
          type: String,
        },
        subtotal: Number,
      },
    ],

    pricing: {
      subTotal: Number,
      shippingCharge: { type: Number, default: 0 },
      tax: { type: Number, default: 0 },
      grandTotal: Number,
    },

    payment: {
      method: {
        type: String,
        enum: ["COD", "RAZORPAY"],
        required: true,
      },

      status: {
        type: String,
        enum: ["pending", "paid", "failed", "refunded"],
        default: "pending",
      },

      razorpay: {
        orderId: String,
        paymentId: String,
        signature: String,
      },
    },

    shippingAddress: {
      fullName: String,
      phone: String,
      email: String,
      addressLine1: String,
      addressLine2: String,
      city: String,
      state: String,
      pincode: String,
      country: { type: String, default: "India" },
    },

    shipment: {
      partner: {
        type: String,
        enum: ["shiprocket", "delhivery"],
      },

      shipmentId: String,
      awb: String,

      courier: String,
      courierPhone: String,

      weight: Number,
      dimensions: String,

      pickupDate: Date,
      deliveredDate: Date,
      estimatedDelivery: Date,

      trackingUrl: String,

      tracking: {
        type: [
          {
            status: String,
            location: String,
            time: Date,
            completed: Boolean,
          },
        ],
        default: [],
      },

      status: {
        type: String,
        enum: [
          "pending",
          "processing",
          "shipped",
          "out_for_delivery",
          "delivered",
          "cancelled",
          "returned",
        ],
        default: "pending",
      },
    },

    orderStatus: {
      type: String,
      enum: [
        "created",
        "confirmed",
        "packed",
        "shipped",
        "delivered",
        "cancelled",
        "returned",
      ],
      default: "created",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Order", OrderSchema);
