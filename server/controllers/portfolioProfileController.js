
const PortfolioProfile = require("../models/PortfolioProfile");
const Profile = require("../models/Profile");

const URL_FIELDS = ["profileImage", "resumeUrl"];
const SOCIAL_FIELDS = ["github", "linkedin", "twitter", "website"];

// Validate HTTP and HTTPS URLs.
const isValidHttpUrl = (value) => {
    if (!value) return true;

    try {
        const parsed = new URL(value);

        return (
            parsed.protocol === "http:" ||
            parsed.protocol === "https:"
        );
    } catch {
        return false;
    }
};

// Get portfolio profile.
const getPortfolioProfile = async (req, res) => {
    try {
        const [profile, legacyProfile] = await Promise.all([
            PortfolioProfile.findOne({ userId: req.userId }),
            Profile.findOne({ userId: req.userId })
        ]);

        const current = profile ? profile.toObject() : {};
        const legacy = legacyProfile ? legacyProfile.toObject() : {};

        const merged = {
            ...legacy,
            ...current,
            fullName: current.fullName || legacy.fullName || "",
            bio: current.bio || legacy.bio || "",
            resumeUrl: current.resumeUrl || legacy.resumeUrl || "",
            socialLinks: Object.fromEntries(
                SOCIAL_FIELDS.map((key) => [
                    key,
                    current.socialLinks?.[key] ||
                    legacy.socialLinks?.[key] ||
                    ""
                ])
            )
        };

        return res.status(200).json({
            success: true,
            profile: merged
        });

    } catch (error) {
        console.error("Get Portfolio Profile Error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error while fetching portfolio profile"
        });
    }
};

// Update portfolio profile.
const updatePortfolioProfile = async (req, res) => {
    try {
        const allowed = [
            "fullName",
            "professionalTitle",
            "profileImage",
            "bio",
            "location",
            "contactEmail",
            "resumeUrl"
        ];

        const updates = {};

        for (const field of allowed) {
            if (req.body[field] !== undefined) {
                updates[field] = String(req.body[field]).trim();
            }
        }

        // Maximum field lengths.
        const maxLengths = {
            fullName: 100,
            professionalTitle: 120,
            profileImage: 2048,
            bio: 2000,
            location: 120,
            contactEmail: 254,
            resumeUrl: 2048
        };

        for (const [field, value] of Object.entries(updates)) {
            if (value.length > maxLengths[field]) {
                return res.status(400).json({
                    success: false,
                    message: `${field} exceeds the maximum allowed length`
                });
            }
        }

        // Validate external URLs and local uploaded files.
        for (const field of URL_FIELDS) {
            const value = updates[field];

            const isLocalProfileImage =
                field === "profileImage" &&
                /^\/uploads\/profile-images\/[A-Za-z0-9_-]+\.(jpg|jpeg|png|webp)$/i.test(value);

            const isLocalResume =
                field === "resumeUrl" &&
                /^\/uploads\/resumes\/[A-Za-z0-9_-]+\.pdf$/i.test(value);

            if (
                value &&
                !isLocalProfileImage &&
                !isLocalResume &&
                !isValidHttpUrl(value)
            ) {
                return res.status(400).json({
                    success: false,
                    message: `${field} must be a valid HTTP or HTTPS URL`
                });
            }
        }

        // Validate contact email.
        if (
            updates.contactEmail &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updates.contactEmail)
        ) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid contact email"
            });
        }

        // Validate social links.
        if (req.body.socialLinks !== undefined) {
            const links = req.body.socialLinks;

            if (
                !links ||
                typeof links !== "object" ||
                Array.isArray(links)
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Social links must be an object"
                });
            }

            updates.socialLinks = {};

            for (const field of SOCIAL_FIELDS) {
                const value = String(links[field] || "").trim();

                if (
                    value.length > 2048 ||
                    !isValidHttpUrl(value)
                ) {
                    return res.status(400).json({
                        success: false,
                        message: `Enter a valid HTTP or HTTPS URL for ${field}`
                    });
                }

                updates.socialLinks[field] = value;
            }
        }

        const profile = await PortfolioProfile.findOneAndUpdate(
            { userId: req.userId },
            {
                $set: updates,
                $setOnInsert: { userId: req.userId }
            },
            {
                returnDocument: "after",
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        return res.status(200).json({
            success: true,
            message: "Portfolio profile saved successfully",
            profile
        });

    } catch (error) {
        console.error("Update Portfolio Profile Error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error while saving portfolio profile"
        });
    }
};

// Upload profile image.
const uploadProfileImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select a profile image."
            });
        }

        const profileImage =
            `/uploads/profile-images/${req.file.filename}`;

        const profile = await PortfolioProfile.findOneAndUpdate(
            { userId: req.userId },
            {
                $set: { profileImage },
                $setOnInsert: { userId: req.userId }
            },
            {
                returnDocument: "after",
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        return res.status(200).json({
            success: true,
            message: "Profile image uploaded successfully.",
            profileImage,
            profile
        });

    } catch (error) {
        console.error("Profile Image Upload Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to upload profile image."
        });
    }
};

// Upload resume PDF.
const uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select a PDF resume."
            });
        }

        const resumeUrl =
            `/uploads/resumes/${req.file.filename}`;

        const profile = await PortfolioProfile.findOneAndUpdate(
            { userId: req.userId },
            {
                $set: { resumeUrl },
                $setOnInsert: { userId: req.userId }
            },
            {
                returnDocument: "after",
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        return res.status(200).json({
            success: true,
            message: "Resume uploaded successfully.",
            resumeUrl,
            profile
        });

    } catch (error) {
        console.error("Resume Upload Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to upload resume."
        });
    }
};

// Export controllers.
module.exports = {
    getPortfolioProfile,
    updatePortfolioProfile,
    uploadProfileImage,
    uploadResume
};
