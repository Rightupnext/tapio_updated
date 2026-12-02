const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./models/user");

async function createAdmin() {
  await mongoose.connect(process.env.MONGO_URL);
  console.log("Connected to MongoDB");

  const email = "admin@tapio.com";
  const passwordHash = await bcrypt.hash("Dheepan@22", 10);

  const existing = await User.findOne({ email });

  if (existing) {
    existing.passwordHash = passwordHash;
    existing.role = "admin";
    existing.logout = false;
    await existing.save();
    console.log("Admin password updated!");
  } else {
    await User.create({
      name: "Admin",
      email,
      passwordHash,
      role: "admin",
      logout: false,
    });
    console.log("Admin created!");
  }

  console.log("Email:   ", email);
  console.log("Password: Dheepan@22");
  process.exit(0);
}

createAdmin().catch((err) => {
  console.error(err);
  process.exit(1);
});
