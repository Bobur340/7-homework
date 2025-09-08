const { Schema, model } = require("mongoose");

const Auth = new Schema({
    username: {
        type: String,
        allowNull: false,
    },
    email: {
        type: String,
        allowNull: false,
    },
    password: {
        type: String,
        allowNull: false,
    },
    otp: {
        type: Number,
        allowNull: true,
        default: 0
    },
    isVerified: {
        type: Boolean,
        allowNull: true,
        default: false
    },
}, { versionKey: false,
    timestamps: true }
)