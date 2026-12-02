const mongoose = require("mongoose");

const NFCDesignSchema = new mongoose.Schema(
{
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  name: {
    type: String,
    default: "Untitled NFC Card"
  },

  // previewImage: {
  //   type: String,
  //   default: null
  // },

  side: {
    type: String,
    enum: ["front", "back"],
    default: "front"
  },

  zoom: {
    type: Number,
    default: 1
  },

  borderRadius: {
    type: Number,
    default: 20
  },

  /* CARD SIZE */

  canvasSettings: {
    width: {
      type: Number,
      default: 1011
    },
    height: {
      type: Number,
      default: 638
    }
  },

  /* FABRIC JSON */

  front: {
    type: Object,
    default: {}
  },

  back: {
    type: Object,
    default: {}
  },

  /* QR */

  qr: {
    url: String,
    fg: String,
    bg: String
  },

  /* TEXT */

  textSettings: {
    fontSize: Number,
    fontFamily: String,
    bold: Boolean,
    italic: Boolean,
    color: String
  },
  export_front_img: String,
  export_back_img: String,
  orientation: {
    type: String,
    enum: ["landscape", "portrait"],
    default: "landscape"
  },

},
{
  timestamps: true
}
);

module.exports = mongoose.model("NFCDesign", NFCDesignSchema);