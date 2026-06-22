const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            required: true,
            enum: ["END_USER", "SUPER_ADMIN", "ORGANIZATION_ADMIN"]
        }
    }, {
    timestamps: true,
    }
);

module.exports = mongoose.model("Users",userSchema);