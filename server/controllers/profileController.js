
const Profile = require("../models/Profile");

// GET USER PROFILE
const getProfile = async (req, res) => {
    try {
        let profile = await Profile.findOne({
            userId: req.userId
        });

        // Create an empty profile if it doesn't exist
        if (!profile) {
            profile = await Profile.create({
                userId: req.userId
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            profile
        });

    } catch (error) {
        console.error("Get Profile Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while fetching profile"
        });
    }
};


// UPDATE USER PROFILE
const updateProfile = async (req, res) => {
    try {
        const { bio, skills, socialLinks, resumeUrl } = req.body || {};

        // Validate skills
        if (skills !== undefined && !Array.isArray(skills)) {
            return res.status(400).json({
                success: false,
                message: "Skills must be an array"
            });
        }

        // Validate social links
        if (
            socialLinks !== undefined &&
            (typeof socialLinks !== "object" ||
             socialLinks === null ||
             Array.isArray(socialLinks))
        ) {
            return res.status(400).json({
                success: false,
                message: "Social links must be an object"
            });
        }

        const profile = await Profile.findOneAndUpdate(
            { userId: req.userId },
            {
                $set: {
                    ...(bio !== undefined && { bio }),
                    ...(skills !== undefined && { skills }),
                    ...(resumeUrl !== undefined && { resumeUrl }),
                    ...(socialLinks !== undefined && {
                        "socialLinks.github": socialLinks.github,
                        "socialLinks.linkedin": socialLinks.linkedin,
                        "socialLinks.twitter": socialLinks.twitter,
                        "socialLinks.website": socialLinks.website
                    })
                }
            },
            {
                returnDocument: "after",
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            profile
        });

    } catch (error) {
        console.error("Update Profile Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while updating profile"
        });
    }
};


module.exports = {
    getProfile,
    updateProfile
};
