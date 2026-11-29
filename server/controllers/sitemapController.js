
const User = require("../models/User");

const getSitemap = async (req, res) => {
    try {
        const siteUrl = (
            process.env.SITE_URL ||
            `${req.protocol}://${req.get("host")}`
        ).replace(/\/+$/, "");

        // Fetch usernames for public portfolio URLs.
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

        const escapeXml = (value) =>
            String(value).replace(/[<>&'"]/g, (character) => ({
                "<": "&lt;",
                ">": "&gt;",
                "&": "&amp;",
                "'": "&apos;",
                '"': "&quot;"
            })[character]);

        // Homepage URL.
        const staticUrls = `
    <url>
        <loc>${escapeXml(`${siteUrl}/`)}</loc>
        <changefreq>weekly</changefreq>
        <priority>1.0</priority>
    </url>`;

        // Public portfolio URLs.
        const portfolioUrls = users
            .filter((user) => user.username.trim())
            .map((user) => {
                const username = encodeURIComponent(
                    user.username.trim().toLowerCase()
                );

                const lastModified =
                    user.updatedAt || user.createdAt;

                const lastmod = lastModified
                    ? new Date(lastModified).toISOString()
                    : "";

                return `
    <url>
        <loc>${escapeXml(`${siteUrl}/${username}`)}</loc>
        ${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}
        <changefreq>weekly</changefreq>
        <priority>0.8</priority>
    </url>`;
            })
            .join("");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticUrls}
${portfolioUrls}
</urlset>`;

        res.set("Content-Type", "application/xml; charset=utf-8");
        res.set("Cache-Control", "public, max-age=3600");

        return res.status(200).send(xml);

    } catch (error) {
        console.error("Sitemap Error:", error);

        return res.status(500).send(
            "Unable to generate sitemap"
        );
    }
};

module.exports = { getSitemap };
