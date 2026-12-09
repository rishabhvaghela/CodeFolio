
const Project = require("../models/Project");
const cloudinary = require("../config/cloudinary");
const crypto = require("crypto");

// Upload buffer to Cloudinary.
const uploadToCloudinary = (buffer, options) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            options,
            (error, result) => {
                if (error) {
                    return reject(error);
                }

                resolve(result);
            }
        );

        stream.end(buffer);
    });
};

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


// UPLOAD PROJECT SCREENSHOT TO CLOUDINARY
const uploadProjectScreenshot = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select a project screenshot."
            });
        }

        // Verify project ownership before uploading.
        const existingProject = await Project.findOne({
            _id: req.params.id,
            userId: req.userId
        });

        if (!existingProject) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        const result = await uploadToCloudinary(
            req.file.buffer,
            {
                resource_type: "image",
                folder: "codefolio/project-screenshots",
                public_id: crypto.randomUUID(),
                transformation: [
                    {
                        quality: "auto",
                        fetch_format: "auto"
                    }
                ]
            }
        );

        const screenshot = result.secure_url;

        const project = await Project.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.userId
            },
            {
                $set: { screenshot }
            },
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

        return res.status(200).json({
            success: true,
            message: "Project screenshot uploaded successfully.",
            screenshot,
            project
        });

    } catch (error) {
        console.error("Project Screenshot Upload Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to upload project screenshot."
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
    uploadProjectScreenshot,
    deleteProject
};
