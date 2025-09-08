const { Schema, model } = require("mongoose");

const UserSchema = new Schema(
  {
    username: {
      type: String,
      required: [true, "Username kiritilishi shart"],
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email kiritilishi shart"],
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "Parol kiritilishi shart"],
    },
    role: {
      type: String,
      enum: ["user", "admin", "superadmin"],
      default: "user",
    },
    otp: {
      type: String, // email orqali yuboriladigan kod
      default: null,
    },
    isVerified: {
      type: Boolean,
      default: false, // OTP tasdiqlanguncha false bo‘ladi
    },
  },
  { timestamps: true, versionKey: false }
);

module.exports = model("User", UserSchema);
