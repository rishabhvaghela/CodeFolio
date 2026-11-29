
const Project = require("../models/Project");

// CREATE PROJECT
const createProject = async (req, res) => {
    try {
        const {
            title,
            description,
            techStack,
            repoLink,
            liveLink,
            screenshot
        } = req.body || {};

        if (!title || !description) {
            return res.status(400).json({
                success: false,
                message: "Title and description are required"
            });
        }

        if (techStack !== undefined && !Array.isArray(techStack)) {
            return res.status(400).json({
                success: false,
                message: "Tech stack must be an array"
            });
        }

        const project = await Project.create({
            userId: req.userId,
            title,
            description,
            techStack: techStack || [],
            repoLink,
            liveLink,
            screenshot
        });

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            project
        });

    } catch (error) {
        console.error("Create Project Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while creating project"
        });
    }
};


// GET ALL PROJECTS
const getProjects = async (req, res) => {
    try {
        const projects = await Project.find({
            userId: req.userId
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: projects.length,
            projects
        });

    } catch (error) {
        console.error("Get Projects Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while fetching projects"
        });
    }
};


// UPDATE PROJECT
const updateProject = async (req, res) => {
    try {
        const {
            title,
            description,
            techStack,
            repoLink,
            liveLink,
            screenshot
        } = req.body || {};

        if (techStack !== undefined && !Array.isArray(techStack)) {
            return res.status(400).json({
                success: false,
                message: "Tech stack must be an array"
            });
        }

        const updates = {};

        if (title !== undefined) updates.title = title;
        if (description !== undefined) updates.description = description;
        if (techStack !== undefined) updates.techStack = techStack;
        if (repoLink !== undefined) updates.repoLink = repoLink;
        if (liveLink !== undefined) updates.liveLink = liveLink;
        if (screenshot !== undefined) updates.screenshot = screenshot;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No fields provided for update"
            });
        }

        const project = await Project.findOneAndUpdate(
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

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project updated successfully",
            project
        });

    } catch (error) {
        console.error("Update Project Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while updating project"
        });
    }
};


// DELETE PROJECT
const deleteProject = async (req, res) => {
    try {
        const project = await Project.findOneAndDelete({
            _id: req.params.id,
            userId: req.userId
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project deleted successfully"
        });

    } catch (error) {
        console.error("Delete Project Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while deleting project"
        });
    }
};


module.exports = {
    createProject,
    getProjects,
    updateProject,
    deleteProject
};
