
const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

require("dotenv").config();

const connectDB = require("./config/db");

const {
    getPublicPortfolioData
} = require("./controllers/portfolioController");

const {
    getSitemap
} = require("./controllers/sitemapController");

const app = express();

// Profile image upload directory
const uploadsDir = path.join(__dirname, "uploads");
const profileImagesDir = path.join(uploadsDir, "profile-images");

// Create upload directories if they do not exist
fs.mkdirSync(profileImagesDir, { recursive: true });

// Serve uploaded images publicly
app.use(
    "/uploads",
    express.static(uploadsDir, {
        index: false,
        dotfiles: "deny",
        maxAge: "7d"
    })
);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS configuration
const allowedOrigins = (
    process.env.CLIENT_URL ||
    "http://localhost:5173,http://127.0.0.1:5173"
)
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (
            !origin ||
            allowedOrigins.includes(origin.replace(/\/$/, ""))
        ) {
            return callback(null, true);
        }

        console.error("Blocked CORS origin:", origin);

        return callback(
            new Error(`Origin not allowed by CORS: ${origin}`)
        );
    },
    credentials: true
}));

// API routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/skills", require("./routes/skillRoutes"));
app.use("/api/portfolio", require("./routes/portfolioRoutes"));
app.use("/api/contact", require("./routes/contactRoutes"));
app.use("/api/templates", require("./routes/templateRoutes"));

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "CodeFolio Backend is Running!"
    });
});

// Get the public website URL
const getSiteUrl = (req) => {
    return (
        process.env.SITE_URL ||
        `${req.protocol}://${req.get("host")}`
    ).replace(/\/+$/, "");
};

// Sitemap
app.get("/sitemap.xml", getSitemap);

// Robots.txt
app.get("/robots.txt", (req, res) => {
    const siteUrl = getSiteUrl(req);

    const robots = `
User-agent: *
Allow: /

Disallow: /dashboard
Disallow: /profile
Disallow: /portfolio-profile
Disallow: /projects
Disallow: /templates
Disallow: /settings

Sitemap: ${siteUrl}/sitemap.xml
`;

    res.type("text/plain").send(robots);
});

// Production frontend directory
const clientDist = path.resolve(
    __dirname,
    process.env.CLIENT_DIST_PATH || "../client/dist"
);

const indexPath = path.join(clientDist, "index.html");

const frontendExists = fs.existsSync(indexPath);

// Reserved frontend routes
const reservedPaths = new Set([
    "api",
    "login",
    "register",
    "verify-email",
    "dashboard",
    "profile",
    "portfolio-profile",
    "projects",
    "templates",
    "settings",
    "contact",
    "forgot-password",
    "reset-password"
]);

// Escape HTML values before inserting them into HTML
const escapeHtml = (value = "") => {
    return String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
};

// Safely serialize JSON-LD
const safeJson = (value) => {
    return JSON.stringify(value).replace(/</g, "\\u003c");
};

// Validate and generate absolute URLs
const getAbsoluteUrl = (value, baseUrl) => {
    if (typeof value !== "string" || !value.trim()) {
        return "";
    }

    try {
        const url = new URL(value.trim(), baseUrl);

        if (!["http:", "https:"].includes(url.protocol)) {
            return "";
        }

        return url.href;
    } catch {
        return "";
    }
};

// Remove existing SEO metadata to prevent duplicates
const removeExistingSeoMetadata = (html) => {
    return html
        .replace(/<title>[\s\S]*?<\/title>/i, "")
        .replace(/<meta\s+name=["']description["'][^>]*>/gi, "")
        .replace(/<meta\s+name=["']robots["'][^>]*>/gi, "")
        .replace(/<meta\s+name=["']author["'][^>]*>/gi, "")
        .replace(/<link\s+rel=["']canonical["'][^>]*>/gi, "")
        .replace(/<meta\s+property=["']og:[^"']+["'][^>]*>/gi, "")
        .replace(/<meta\s+name=["']twitter:[^"']+["'][^>]*>/gi, "")
        .replace(
            /<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi,
            ""
        );
};

// Generate server-side portfolio SEO metadata
const createPortfolioHtml = (html, portfolio, req) => {
    const siteUrl = getSiteUrl(req);

    const username = portfolio.user.username;
    const profile = portfolio.profile || {};

    const developerName =
        profile.fullName ||
        portfolio.user.name ||
        "Developer";

    const professionalTitle =
        profile.professionalTitle ||
        "Developer";

    const title = `${developerName} | ${professionalTitle}`;

    const bio =
        typeof profile.bio === "string"
            ? profile.bio.trim()
            : "";

    const description = (
        bio ||
        `Explore ${developerName}'s projects, skills and developer portfolio on CodeFolio.`
    )
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 160);

    const canonicalUrl =
        `${siteUrl}/${encodeURIComponent(username)}`;

    const imageUrl = getAbsoluteUrl(
        profile.profileImage,
        siteUrl
    );

    const socialLinks = Object.values(
        profile.socialLinks || {}
    )
        .map((url) => getAbsoluteUrl(url, siteUrl))
        .filter(Boolean);

    // Structured data for search engines
    const personSchema = {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "url": canonicalUrl,
        "mainEntity": {
            "@type": "Person",
            "name": developerName,
            "jobTitle": professionalTitle,
            "description": description,
            ...(imageUrl ? { image: imageUrl } : {}),
            ...(profile.location
                ? {
                    address: {
                        "@type": "PostalAddress",
                        addressLocality: profile.location
                    }
                }
                : {}),
            ...(socialLinks.length
                ? { sameAs: socialLinks }
                : {})
        }
    };

    const metadata = `
        <title>${escapeHtml(title)}</title>

        <meta name="description" content="${escapeHtml(description)}">
        <meta name="author" content="${escapeHtml(developerName)}">
        <meta name="robots" content="index, follow">

        <link rel="canonical" href="${escapeHtml(canonicalUrl)}">

        <meta property="og:type" content="profile">
        <meta property="og:site_name" content="CodeFolio">
        <meta property="og:title" content="${escapeHtml(title)}">
        <meta property="og:description" content="${escapeHtml(description)}">
        <meta property="og:url" content="${escapeHtml(canonicalUrl)}">

        ${imageUrl
            ? `<meta property="og:image" content="${escapeHtml(imageUrl)}">`
            : ""}

        <meta name="twitter:card" content="${imageUrl ? "summary_large_image" : "summary"}">
        <meta name="twitter:title" content="${escapeHtml(title)}">
        <meta name="twitter:description" content="${escapeHtml(description)}">

        ${imageUrl
            ? `<meta name="twitter:image" content="${escapeHtml(imageUrl)}">`
            : ""}

        <script type="application/ld+json">${safeJson(personSchema)}</script>
    `;

    const cleanedHtml = removeExistingSeoMetadata(html);

    return cleanedHtml.replace(
        "</head>",
        `${metadata}\n</head>`
    );
};

// Generate SEO metadata for invalid portfolio URLs
const createNotFoundHtml = (html) => {
    const metadata = `
        <title>Portfolio Not Found | CodeFolio</title>
        <meta
            name="description"
            content="The requested developer portfolio could not be found on CodeFolio."
        >
        <meta name="robots" content="noindex, nofollow">
    `;

    const cleanedHtml = removeExistingSeoMetadata(html);

    return cleanedHtml.replace(
        "</head>",
        `${metadata}\n</head>`
    );
};

// Serve frontend when production build exists
if (frontendExists) {
    const htmlTemplate = fs.readFileSync(indexPath, "utf8");

    // Serve static assets without automatically serving index.html
    app.use(express.static(clientDist, {
        index: false
    }));

    // Handle portfolio URLs and React Router pages
    app.use(async (req, res, next) => {
        if (req.method !== "GET") {
            return next();
        }

        let pathname;

        try {
            pathname = decodeURIComponent(
                req.path.replace(/^\/+|\/+$/g, "")
            );
        } catch {
            return res.status(400).send("Invalid URL");
        }

        const isSingleSegment =
            pathname.length > 0 &&
            !pathname.includes("/");

        // Public portfolio route: /username
        if (
            isSingleSegment &&
            !reservedPaths.has(pathname.toLowerCase())
        ) {
            try {
                const portfolio =
                    await getPublicPortfolioData(pathname);

                if (
                    !portfolio ||
                    !portfolio.user ||
                    !portfolio.user.username
                ) {
                    return res.status(404)
                        .type("html")
                        .send(createNotFoundHtml(htmlTemplate));
                }

                const seoHtml = createPortfolioHtml(
                    htmlTemplate,
                    portfolio,
                    req
                );

                return res.status(200)
                    .type("html")
                    .send(seoHtml);

            } catch (error) {
                console.error("Portfolio SEO Error:", error);
                return next(error);
            }
        }

        // Serve other React Router pages
        return res.status(200)
            .type("html")
            .send(htmlTemplate);
    });
}

// Error handler
app.use((error, req, res, next) => {
    console.error(error);

    if (res.headersSent) {
        return next(error);
    }

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);

            if (frontendExists) {
                console.log("Production frontend is being served.");
            } else {
                console.log(
                    "Frontend build not found. Run npm run build in client."
                );
            }
        });

    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();
