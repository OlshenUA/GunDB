const mongoose = require("mongoose");

const gunSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required:true,
        },
        damage: {
            type: String,
            required:true,
        },
        magazine: {
            type: String,
            required:true
        },
        firerate: {
            type: String,
            required:true,
        }
    }
);

const Gun = mongoose.model("Gun", gunSchema);
module.exports = Gun;