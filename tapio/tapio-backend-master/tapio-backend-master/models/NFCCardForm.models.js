const mongoose = require("mongoose");

const Schema = mongoose.Schema;

/* -------------------- SUB SCHEMAS -------------------- */

// Identity
const IdentitySchema = new Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, trim: true },
  fullName: { type: String, trim: true },
  company: { type: String, trim: true },
  designation: { type: String, trim: true },
  tagline: { type: String, trim: true },
  about: { type: String, trim: true },
});

// Contact
const ContactSchema = new Schema({
  phone: { type: String, required: true },
  altPhone: { type: String },
  whatsapp: { type: String },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
  },
  website: { type: String },
  address: { type: String },
});

// Images
const ImageSchema = new Schema({
  profileImg: { type: String },
  coverImg: { type: String },
});

// Social
const SocialSchema = new Schema(
  {
    instagram: String,
    linkedin: String,
    twitter: String,
    facebook: String,
    youtube: String,
    github: String,
    telegram: String,
    tiktok: String,
    threads: String,
    pinterest: String,
  },
  { _id: false }
);

// Custom Links
const CustomLinkSchema = new Schema({
  label: String,
  url: String,
});

// Media
const MediaSchema = new Schema({
  youtubeVideoIds: [{ type: String }],
  mapEmbeds: [{ type: String }],
});

// Products
const ProductSchema = new Schema({
  title: String,
  desc: String,
  price: String,
  url: String,
  img: String,
});

// CTA
const CTASchema = new Schema(
  {
    saveContact: { type: Boolean, default: true },
    callNow: { type: Boolean, default: true },
    whatsapp: { type: Boolean, default: true },
    sendEmail: { type: Boolean, default: true },
    openWebsite: { type: Boolean, default: false },
  },
  { _id: false }
);

// Theme
const ThemeSchema = new Schema({
  accentColor: { type: String, default: "#000000" },
  cardStyle: {
    type: String,
    enum: ["white", "gradient", "solid", "dark", "glass"],
    default: "white",
  },
  fontStyle: {
    type: String,
    enum: ["modern", "serif", "mono", "classic", "minimal"],
    default: "modern",
  },
});

// Meta
const MetaSchema = new Schema({
  version: { type: String, default: "1.0" },
  createdAt: { type: Date, default: Date.now },
});

/* -------------------- MAIN SCHEMA -------------------- */

const NFCCardFormSchema = new Schema(
  {
    identity: IdentitySchema,
    contact: ContactSchema,
    images: ImageSchema,
    social: SocialSchema,
    customLinks: [CustomLinkSchema],
    media: MediaSchema,
    products: [ProductSchema],
    ctas: CTASchema,
    theme: ThemeSchema,
    meta: MetaSchema,
    route:{
      type:String
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

/* -------------------- EXPORT -------------------- */

module.exports = mongoose.model("NFCCardForm", NFCCardFormSchema);