
const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        category: {
            type: String,
            required: true,
            enum: ["Frontend", "Backend", "DevOps", "Other"]
        },

        skills: {
            type: [String],
            required: true,
            default: []
        }
    },
    {
        timestamps: true
    }
);

const Skill = mongoose.model("Skill", skillSchema);

module.exports = Skill;
