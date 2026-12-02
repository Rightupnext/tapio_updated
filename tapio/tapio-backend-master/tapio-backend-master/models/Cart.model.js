const mongoose = require("mongoose");

const CartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // one cart per user
    },

    UserDetails: {
      name: String,
      phone: String,
      designation: String,
      company: String,
      email: String,
      logo: String, // path
    },

    qrUrl: {
      type: String,
      default: "https://tapio.cards",
    },

    route: {
      type: String,
    },

    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          // required: true,
        },

        quantity: {
          type: Number,
          required: true,
          min: 1,
          default: 1,
        },

        // ✅ DESIGN PER PRODUCT (BEST STRUCTURE)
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
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Cart", CartSchema);