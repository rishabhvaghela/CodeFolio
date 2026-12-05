
import { API_ORIGIN } from "../config/api";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import TemplateRenderer from "../templates/TemplateRenderer";
import { Helmet } from "react-helmet-async";

function getValidUrl(value, baseUrl) {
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
}

function PublicPortfolio() {
    const { username } = useParams();

    const [portfolio, setPortfolio] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const fetchPortfolio = async () => {
            try {
                setLoading(true);
                setError("");
                setPortfolio(null);

                const response = await fetch(
                    `${API_ORIGIN}/api/portfolio/${encodeURIComponent(username)}`,
                    { signal: controller.signal }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Portfolio not found"
                    );
                }

                if (!data.portfolio?.user) {
                    throw new Error("Portfolio data is unavailable");
                }

                setPortfolio(data.portfolio);
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(
                        err.message || "Unable to load portfolio"
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchPortfolio();

        return () => controller.abort();
    }, [username]);

    // Loading state
    if (loading) {
        return (
            <>
                <Helmet>
                    <title>Loading Portfolio | CodeFolio</title>
                    <meta name="robots" content="noindex, nofollow" />
                </Helmet>

                <main className="min-h-screen min-h-[100svh] w-full flex items-center justify-center px-4 py-8 text-center">
                    <p className="text-sm sm:text-base break-words">
                        Loading portfolio...
                    </p>
                </main>
            </>
        );
    }

    // Error state
    if (error || !portfolio) {
        return (
            <>
                <Helmet>
                    <title>Portfolio Not Found | CodeFolio</title>
                    <meta name="robots" content="noindex, nofollow" />
                    <meta
                        name="description"
                        content="The requested developer portfolio could not be found."
                    />
                </Helmet>

                <main className="min-h-screen min-h-[100svh] w-full flex items-center justify-center px-4 py-8 text-center">
                    <div className="w-full max-w-lg">
                        <h2 className="text-lg sm:text-xl md:text-2xl text-red-500 break-words leading-relaxed">
                            {error || "Portfolio not found"}
                        </h2>
                    </div>
                </main>
            </>
        );
    }

    const { user, profile } = portfolio;

    // Developer information
    const developerName =
        profile?.fullName?.trim() ||
        user.name ||
        user.username;

    const professionalTitle =
        profile?.professionalTitle?.trim() ||
        "Developer";

    const pageTitle = `${developerName} | ${professionalTitle}`;

    const description = (
        profile?.bio?.trim() ||
        `Explore ${developerName}'s developer portfolio on CodeFolio. Discover projects, technical skills and professional experience.`
    )
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 160);

    // Production domain, with browser origin as fallback
    const siteUrl = (
        import.meta.env.VITE_SITE_URL ||
        window.location.origin
    ).replace(/\/+$/, "");

    const normalizedUsername = String(username || "").trim();

    const canonicalUrl =
        `${siteUrl}/${encodeURIComponent(normalizedUsername)}`;

    // Validate profile image URL
    const profileImageUrl = getValidUrl(
        profile?.profileImage,
        siteUrl
    );

    // Validate social profile URLs
    const sameAs = Object.values(
        profile?.socialLinks || {}
    )
        .map((url) => getValidUrl(url, siteUrl))
        .filter(Boolean);

    // JSON-LD structured data
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "name": pageTitle,
        "url": canonicalUrl,
        "mainEntity": {
            "@type": "Person",
            "name": developerName,
            "jobTitle": professionalTitle,
            "description": description,
            ...(profileImageUrl
                ? { image: profileImageUrl }
                : {}),
            ...(profile?.location
                ? {
                    address: {
                        "@type": "PostalAddress",
                        "addressLocality": profile.location
                    }
                }
                : {}),
            ...(sameAs.length > 0 ? { sameAs } : {})
        }
    };

    return (
        <>
            <Helmet>
                {/* Basic SEO */}
                <title>{pageTitle}</title>

                <meta name="description" content={description} />
                <meta name="author" content={developerName} />
                <meta name="robots" content="index, follow" />

                <link rel="canonical" href={canonicalUrl} />

                {/* Open Graph */}
                <meta property="og:type" content="profile" />
                <meta property="og:site_name" content="CodeFolio" />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={description} />
                <meta property="og:url" content={canonicalUrl} />

                {profileImageUrl && (
                    <>
                        <meta
                            property="og:image"
                            content={profileImageUrl}
                        />
                        <meta
                            property="og:image:alt"
                            content={`${developerName} - Developer Portfolio`}
                        />
                    </>
                )}

                {/* Twitter Cards */}
                <meta
                    name="twitter:card"
                    content={
                        profileImageUrl
                            ? "summary_large_image"
                            : "summary"
                    }
                />

                <meta name="twitter:title" content={pageTitle} />
                <meta
                    name="twitter:description"
                    content={description}
                />

                {profileImageUrl && (
                    <meta
                        name="twitter:image"
                        content={profileImageUrl}
                    />
                )}

                {/* JSON-LD Structured Data */}
                <script type="application/ld+json">
                    {JSON.stringify(structuredData).replace(
                        /</g,
                        "\\u003c"
                    )}
                </script>
            </Helmet>

            <TemplateRenderer portfolio={portfolio} />
        </>
    );
}

export default PublicPortfolio;
