
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getTemplate,
    updateTemplate
} = require("../controllers/templateController");

router.get("/", protect, getTemplate);
router.put("/", protect, updateTemplate);

module.exports = router;
