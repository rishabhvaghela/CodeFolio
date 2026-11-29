
const Skill = require("../models/Skill");

// CREATE SKILLS
const createSkill = async (req, res) => {
    try {
        const { category, skills } = req.body || {};

        if (!category || !["Frontend", "Backend", "DevOps", "Other"].includes(category) || !Array.isArray(skills) || skills.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Category and skills are required"
            });
        }

        const skill = await Skill.create({
            userId: req.userId,
            category,
            skills
        });

        res.status(201).json({
            success: true,
            message: "Skills added successfully",
            skill
        });

    } catch (error) {
        console.error("Create Skill Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while adding skills"
        });
    }
};


// GET ALL SKILLS
const getSkills = async (req, res) => {
    try {
        const skills = await Skill.find({
            userId: req.userId
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: skills.length,
            skills
        });

    } catch (error) {
        console.error("Get Skills Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while fetching skills"
        });
    }
};


// UPDATE SKILLS
const updateSkill = async (req, res) => {
    try {
        const { category, skills } = req.body || {};

        if (category === undefined && skills === undefined) {
            return res.status(400).json({
                success: false,
                message: "Provide category or skills to update"
            });
        }

        if (
            category !== undefined &&
            !["Frontend", "Backend", "DevOps", "Other"].includes(category)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid skill category"
            });
        }

        if (skills !== undefined && !Array.isArray(skills)) {
            return res.status(400).json({
                success: false,
                message: "Skills must be an array"
            });
        }

        const updates = {};

        if (category !== undefined) updates.category = category;
        if (skills !== undefined) updates.skills = skills;

        const skill = await Skill.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.userId
            },
            { $set: updates },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!skill) {
            return res.status(404).json({
                success: false,
                message: "Skill record not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Skills updated successfully",
            skill
        });

    } catch (error) {
        console.error("Update Skill Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while updating skills"
        });
    }
};


// DELETE SKILLS
const deleteSkill = async (req, res) => {
    try {
        const skill = await Skill.findOneAndDelete({
            _id: req.params.id,
            userId: req.userId
        });

        if (!skill) {
            return res.status(404).json({
                success: false,
                message: "Skill record not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Skills deleted successfully"
        });

    } catch (error) {
        console.error("Delete Skill Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while deleting skills"
        });
    }
};


module.exports = {
    createSkill,
    getSkills,
    updateSkill,
    deleteSkill
};
