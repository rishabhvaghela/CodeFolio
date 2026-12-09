
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    imageUpload
} = require("../middleware/cloudinaryUpload");

const {
    createProject,
    getProjects,
    updateProject,
    uploadProjectScreenshot,
    deleteProject
} = require("../controllers/projectController");

// All routes require JWT authentication
router.post("/", protect, createProject);
router.get("/", protect, getProjects);
router.put("/:id", protect, updateProject);

// Upload project screenshot to Cloudinary
router.post(
    "/:id/upload-screenshot",
    protect,
    imageUpload.single("screenshot"),
    uploadProjectScreenshot
);

router.delete("/:id", protect, deleteProject);

module.exports = router;
