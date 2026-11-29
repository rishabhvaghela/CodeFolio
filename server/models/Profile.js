
const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },

        bio: {
            type: String,
            default: ""
        },

        skills: {
            type: [String],
            default: []
        },

        socialLinks: {
            github: {
                type: String,
                default: ""
            },
            linkedin: {
                type: String,
                default: ""
            },
            twitter: {
                type: String,
                default: ""
            },
            website: {
                type: String,
                default: ""
            }
        },

        resumeUrl: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

const Profile = mongoose.model("Profile", profileSchema);

module.exports = Profile;
