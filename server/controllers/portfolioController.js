
const User = require("../models/User");
const PortfolioProfile = require("../models/PortfolioProfile");
const Profile = require("../models/Profile");
const Project = require("../models/Project");
const Skill = require("../models/Skill");

// Reusable function to fetch complete public portfolio data.
const getPublicPortfolioData = async (username) => {
    if (typeof username !== "string" || !username.trim()) {
        return null;
    }

    const normalizedUsername = username.trim().toLowerCase();

    const user = await User.findOne({
        username: normalizedUsername
    }).select("name username templateId");

    if (!user) {
        return null;
    }

    const [portfolioProfile, legacyProfile] = await Promise.all([
        PortfolioProfile.findOne({ userId: user._id }),
        Profile.findOne({ userId: user._id })
    ]);

    const currentProfile = portfolioProfile
        ? portfolioProfile.toObject()
        : {};

    const oldProfile = legacyProfile
        ? legacyProfile.toObject()
        : {};

    // Combine current and legacy profile data.
    const profile = {
        ...oldProfile,
        ...currentProfile,

        fullName:
            currentProfile.fullName ||
            oldProfile.fullName ||
            user.name,

        professionalTitle:
            currentProfile.professionalTitle ||
            oldProfile.professionalTitle ||
            currentProfile.jobTitle ||
            oldProfile.jobTitle ||
            "Developer",

        bio:
            currentProfile.bio ||
            oldProfile.bio ||
            "",

        profileImage:
            currentProfile.profileImage ||
            oldProfile.profileImage ||
            currentProfile.avatar ||
            oldProfile.avatar ||
            "",

        location:
            currentProfile.location ||
            oldProfile.location ||
            "",

        resumeUrl:
            currentProfile.resumeUrl ||
            oldProfile.resumeUrl ||
            "",

        socialLinks: Object.fromEntries(
            ["github", "linkedin", "twitter", "website"].map((key) => [
                key,
                currentProfile.socialLinks?.[key] ||
                    oldProfile.socialLinks?.[key] ||
                    ""
            ])
        )
    };

    // Fetch public projects.
    const projects = await Project.find({
        userId: user._id
    }).sort({ createdAt: -1 });

    // Fetch skills.
    let skills = await Skill.find({
        userId: user._id
    }).sort({ createdAt: -1 });

    // Support skills stored in the legacy profile.
    if (
        skills.length === 0 &&
        Array.isArray(oldProfile.skills) &&
        oldProfile.skills.length
    ) {
        skills = [{
            _id: "legacy-profile-skills",
            category: "Other",
            skills: oldProfile.skills
        }];
    }

    return {
        user: {
            ...user.toObject(),
            name: profile.fullName || user.name
        },
        profile,
        projects,
        skills
    };
};

// Existing public JSON API.
const getPublicPortfolio = async (req, res) => {
    try {
        const portfolio = await getPublicPortfolioData(
            req.params.username
        );

        if (!portfolio) {
            return res.status(404).json({
                success: false,
                message: "Portfolio not found"
            });
        }

        return res.status(200).json({
            success: true,
            portfolio
        });

    } catch (error) {
        console.error("Public Portfolio Error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error while fetching portfolio"
        });
    }
};

module.exports = {
    getPublicPortfolio,
    getPublicPortfolioData
};
