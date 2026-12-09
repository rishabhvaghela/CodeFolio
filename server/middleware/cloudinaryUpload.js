
const multer = require("multer");

const storage = multer.memoryStorage();

// Image upload: profile images and project screenshots
const imageUpload = multer({
    storage,
    limits: {
        fileSize: 2 * 1024 * 1024
    },
    fileFilter: (req, file, callback) => {
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.mimetype)) {
            return callback(
                new Error("Only JPG, PNG and WebP images are allowed.")
            );
        }

        callback(null, true);
    }
});

// Resume upload: PDF only
const resumeUpload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, callback) => {
        const extension = file.originalname
            .split(".")
            .pop()
            .toLowerCase();

        if (
            file.mimetype !== "application/pdf" ||
            extension !== "pdf"
        ) {
            return callback(
                new Error("Only PDF resume files are allowed.")
            );
        }

        callback(null, true);
    }
});

module.exports = {
    imageUpload,
    resumeUpload
};
