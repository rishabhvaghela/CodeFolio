
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        techStack: {
            type: [String],
            default: []
        },

        repoLink: {
            type: String,
            default: ""
        },

        liveLink: {
            type: String,
            default: ""
        },

        screenshot: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

const Project = mongoose.model("Project", projectSchema);

module.exports = Project;
