
const User = require("../models/User");

const RESERVED_PATHS = new Set([
    "api",
    "login",
    "register",
    "dashboard",
    "profile",
    "portfolio-profile",
    "projects",
    "templates",
    "settings",
    "contact",
    "forgot-password",
    "reset-password",
    "robots.txt",
    "sitemap.xml"
]);

// Escape special XML characters.
const escapeXml = (value) => {
    return String(value).replace(/[<>&'"]/g, (character) => ({
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        "'": "&apos;",
        '"': "&quot;"
    })[character]);
};

// Generate a valid ISO date.
const getLastModified = (date) => {
    if (!date) {
        return "";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "";
    }

    return parsedDate.toISOString();
};

const getSitemap = async (req, res) => {
    try {
        const siteUrl = (
            process.env.SITE_URL ||
            `${req.protocol}://${req.get("host")}`
        ).replace(/\/+$/, "");

        // Fetch users with usernames.
        const users = await User.find({
            username: {
                $exists: true,
                $type: "string",
                $ne: ""
            }
        })
            .select("username updatedAt createdAt")
            .sort({ createdAt: -1 })
            .lean();

        // Homepage URL.
        const staticUrls = `
    <url>
        <loc>${escapeXml(`${siteUrl}/`)}</loc>
        <changefreq>weekly</changefreq>
        <priority>1.0</priority>
    </url>`;

        // Generate public portfolio URLs.
        const portfolioUrls = users
            .filter((user) => {
                if (
                    !user.username ||
                    typeof user.username !== "string"
                ) {
                    return false;
                }

                const username = user.username.trim().toLowerCase();

                return (
                    username.length > 0 &&
                    !username.includes("/") &&
                    !RESERVED_PATHS.has(username)
                );
            })
            .map((user) => {
                const username = encodeURIComponent(
                    user.username.trim().toLowerCase()
                );

                const lastmod = getLastModified(
                    user.updatedAt || user.createdAt
                );

                const portfolioUrl =
                    `${siteUrl}/${username}`;

                return `
    <url>
        <loc>${escapeXml(portfolioUrl)}</loc>
        ${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}
        <changefreq>weekly</changefreq>
        <priority>0.8</priority>
    </url>`;
            })
            .join("");

        // Complete XML sitemap.
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticUrls}
${portfolioUrls}
</urlset>`;

        res.set({
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600"
        });

        return res.status(200).send(xml);

    } catch (error) {
        console.error("Sitemap Error:", error);

        return res.status(500).send(
            "Unable to generate sitemap"
        );
    }
};

module.exports = {
    getSitemap
};
