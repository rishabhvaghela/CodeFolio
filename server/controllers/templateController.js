
const User = require("../models/User");


const getTemplate = async (req, res) => {
    try {
        const user = await User.findById(req.userId).select(
            "name username templateId"
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            name: user.name,
            username: user.username,
            templateId: user.templateId
        });

    } catch (error) {
        console.error("Get Template Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while fetching template"
        });
    }
};


// UPDATE PORTFOLIO TEMPLATE
const updateTemplate = async (req, res) => {
    try {
        const { templateId } = req.body;

        const allowedTemplates = ["minimalist", "cyberpunk"];

        if (!allowedTemplates.includes(templateId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid template selected"
            });
        }

        const user = await User.findByIdAndUpdate(
            req.userId,
            { templateId },
            { returnDocument: "after" }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Template updated successfully",
            templateId: user.templateId
        });

    } catch (error) {
        console.error("Update Template Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while updating template"
        });
    }
};

module.exports = { getTemplate, updateTemplate };
