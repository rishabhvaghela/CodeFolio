
import { API_ORIGIN } from "../config/api";
import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar.jsx";
import Header from "../components/Header";
import StatCard from "../components/StatCard";

import {
    Plus,
    ExternalLink,
    Copy,
    Check,
    Globe,
    Palette
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const API_BASE = `${API_ORIGIN}/api`;

function DashboardSkeleton({ isDark }) {
    const skeletonColor = isDark
        ? "bg-white/[0.07]"
        : "bg-gray-200";

    const shimmerColor = isDark
        ? "after:bg-gradient-to-r after:from-transparent after:via-white/[0.08] after:to-transparent"
        : "after:bg-gradient-to-r after:from-transparent after:via-white/60 after:to-transparent";

    const Skeleton = ({ className = "" }) => (
        <div
            className={`relative overflow-hidden ${skeletonColor} ${className}`}
        >
            <div
                className={`absolute inset-0 -translate-x-full animate-[skeleton-shimmer_1.5s_infinite] ${shimmerColor}`}
            />
        </div>
    );

    const cardColor = isDark
        ? "bg-[#111111] border-white/10"
        : "bg-white border-gray-200";

    return (
        <div className="w-full max-w-7xl mx-auto p-4 sm:p-5 md:p-6 lg:p-8 animate-pulse">

            {/* Welcome Section */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 sm:mb-8">
                <div className="flex-1 space-y-3">
                    <Skeleton className="h-8 w-52 max-w-full" />
                    <Skeleton className="h-4 w-72 max-w-full" />
                </div>

                <Skeleton className="h-12 w-full sm:w-36" />
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {[1, 2, 3].map((item) => (
                    <div
                        key={item}
                        className={`border p-5 sm:p-6 ${cardColor}`}
                    >
                        <Skeleton className="h-4 w-28 mb-5" />
                        <Skeleton className="h-9 w-20 mb-4" />
                        <Skeleton className="h-3 w-44 max-w-full" />
                    </div>
                ))}
            </div>

            {/* Portfolio Section */}
            <div className={`mt-6 sm:mt-8 border p-4 sm:p-6 ${cardColor}`}>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                    <div className="space-y-3">
                        <Skeleton className="h-6 w-40" />
                        <Skeleton className="h-4 w-64 max-w-full" />
                    </div>

                    <Skeleton className="h-9 w-32" />
                </div>

                <div className={`mt-5 sm:mt-6 border p-3 sm:p-5 ${isDark ? "bg-[#080808] border-white/10" : "bg-gray-50 border-gray-200"}`}>
                    <Skeleton className="h-4 w-48 mb-4" />

                    <div className="flex flex-col lg:flex-row gap-3">
                        <Skeleton className="h-12 flex-1" />
                        <Skeleton className="h-12 w-full lg:w-32" />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 mt-5">
                        <Skeleton className="h-12 w-full sm:w-44" />
                        <Skeleton className="h-12 w-full sm:w-44" />
                    </div>
                </div>
            </div>

            {/* Active Template Section */}
            <div className={`mt-5 sm:mt-6 border p-4 sm:p-6 ${cardColor}`}>
                <div className="flex items-center gap-3">
                    <Skeleton className="h-6 w-6" />
                    <Skeleton className="h-6 w-56 max-w-full" />
                </div>

                <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-3">
                        <Skeleton className="h-6 w-36" />
                        <Skeleton className="h-4 w-56 max-w-full" />
                    </div>

                    <Skeleton className="h-9 w-36" />
                </div>
            </div>

        </div>
    );
}

function Dashboard() {
    const navigate = useNavigate();
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const [projects, setProjects] = useState([]);
    const [skills, setSkills] = useState([]);
    const [profile, setProfile] = useState(null);

    const [username, setUsername] = useState("");
    const [activeTemplate, setActiveTemplate] = useState("minimalist");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);
    const [portfolioPublished, setPortfolioPublished] = useState(false);

    const colors = {
        page: isDark ? "bg-[#080808]" : "bg-gray-50",
        text: isDark ? "text-white" : "text-gray-900",
        muted: isDark ? "text-gray-500" : "text-gray-600",
        secondary: isDark ? "text-gray-400" : "text-gray-600",
        card: isDark
            ? "bg-[#111111] border-white/10"
            : "bg-white border-gray-200",
        inner: isDark
            ? "bg-[#080808] border-white/10"
            : "bg-gray-50 border-gray-200",
        outlineButton: isDark
            ? "border-white/20 text-white hover:bg-white/10"
            : "border-gray-300 text-gray-800 hover:bg-gray-100",
        primaryButton: isDark
            ? "bg-white text-black hover:bg-gray-200"
            : "bg-gray-900 text-white hover:bg-gray-700"
    };

    const portfolioUrl = username
        ? `${window.location.origin}/${username}`
        : "";

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const token = localStorage.getItem("codefolio_token");

                if (!token) {
                    throw new Error("Please login to access your dashboard.");
                }

                const headers = {
                    Authorization: `Bearer ${token}`,
                };

                const [
                    profileResponse,
                    projectsResponse,
                    skillsResponse,
                    templateResponse
                ] = await Promise.all([
                    fetch(`${API_BASE}/users/profile`, { headers }),
                    fetch(`${API_BASE}/projects`, { headers }),
                    fetch(`${API_BASE}/skills`, { headers }),
                    fetch(`${API_BASE}/templates`, { headers }),
                ]);

                const [
                    profileData,
                    projectsData,
                    skillsData,
                    templateData
                ] = await Promise.all([
                    profileResponse.json(),
                    projectsResponse.json(),
                    skillsResponse.json(),
                    templateResponse.json(),
                ]);

                if (
                    !profileResponse.ok ||
                    !projectsResponse.ok ||
                    !skillsResponse.ok ||
                    !templateResponse.ok
                ) {
                    throw new Error(
                        profileData.message ||
                        projectsData.message ||
                        skillsData.message ||
                        templateData.message ||
                        "Unable to load dashboard data."
                    );
                }

                setProfile(profileData.profile || profileData);

                setProjects(
                    Array.isArray(projectsData)
                        ? projectsData
                        : projectsData.projects || []
                );

                setSkills(
                    Array.isArray(skillsData)
                        ? skillsData
                        : skillsData.skills || []
                );

                setUsername(templateData.username || "");
                setActiveTemplate(templateData.templateId || "minimalist");

                if (templateData.username) {
                    try {
                        const publicResponse = await fetch(
                            `${API_BASE}/portfolio/${templateData.username}`
                        );

                        setPortfolioPublished(publicResponse.ok);
                    } catch {
                        setPortfolioPublished(false);
                    }
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const totalSkills = skills.reduce((total, category) => {
        if (Array.isArray(category.skills)) {
            return total + category.skills.length;
        }

        return total;
    }, 0);

    const calculateProfileCompletion = () => {
        if (!profile) return 0;

        const checks = [
            Boolean(profile.bio),
            Boolean(profile.resumeUrl),
            Array.isArray(profile.skills) && profile.skills.length > 0,
            profile.socialLinks &&
                Object.values(profile.socialLinks).some(Boolean),
        ];

        const completed = checks.filter(Boolean).length;

        return Math.round((completed / checks.length) * 100);
    };

    const profileCompletion = calculateProfileCompletion();

    const handleCopyUrl = async () => {
        try {
            await navigator.clipboard.writeText(portfolioUrl);
            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);
        } catch {
            setError("Unable to copy portfolio URL.");
        }
    };

    return (
        <div className={`min-h-screen w-full flex flex-col md:flex-row ${colors.page} ${colors.text}`}>
            <Sidebar />

            <main className="flex-1 min-w-0 w-full">
                <Header />

                {loading ? (
                    <DashboardSkeleton isDark={isDark} />
                ) : (
                    <div className="w-full max-w-7xl mx-auto p-4 sm:p-5 md:p-6 lg:p-8">

                        {/* Welcome Section */}
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 sm:mb-8">
                            <div className="min-w-0">
                                <h1 className="text-2xl sm:text-3xl font-bold">
                                    Welcome back!
                                </h1>

                                <p className={`${colors.muted} mt-2 text-sm sm:text-base`}>
                                    Here's an overview of your portfolio.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => navigate("/projects")}
                                className={`${colors.primaryButton} w-full sm:w-auto justify-center px-5 py-3 flex items-center gap-2 font-semibold transition`}
                            >
                                <Plus size={18} />
                                Add Project
                            </button>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="border border-red-500/30 bg-red-500/10 text-red-500 p-3 sm:p-4 mb-6 break-words">
                                {error}
                            </div>
                        )}

                        {/* Statistics */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                            <StatCard
                                title="Total Projects"
                                value={String(projects.length).padStart(2, "0")}
                                description="Projects in your portfolio"
                            />

                            <StatCard
                                title="Skills"
                                value={String(totalSkills).padStart(2, "0")}
                                description="Technologies added"
                            />

                            <StatCard
                                title="Profile Completion"
                                value={`${profileCompletion}%`}
                                description="Complete your developer profile"
                            />
                        </div>

                        {/* Public Portfolio Section */}
                        <div className={`mt-6 sm:mt-8 border p-4 sm:p-6 ${colors.card}`}>
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                                <div className="min-w-0">
                                    <h2 className="text-lg sm:text-xl font-semibold flex items-center gap-2">
                                        <Globe size={20} className="text-blue-500 shrink-0" />
                                        Your Portfolio
                                    </h2>

                                    <p className={`${colors.muted} text-sm mt-2`}>
                                        Your professional identity on the web.
                                    </p>
                                </div>

                                <span
                                    className={`text-sm px-4 py-2 border w-fit shrink-0 ${
                                        portfolioPublished
                                            ? "border-green-500/30 text-green-500"
                                            : "border-yellow-500/30 text-yellow-600"
                                    }`}
                                >
                                    {portfolioPublished ? "Published" : "Not Available"}
                                </span>
                            </div>

                            <div className={`mt-5 sm:mt-6 border p-3 sm:p-5 ${colors.inner}`}>
                                <p className={`${colors.secondary} text-sm`}>
                                    Your public portfolio URL
                                </p>

                                <div className="flex flex-col lg:flex-row gap-3 mt-3">
                                    <div className={`min-w-0 flex-1 border p-3 sm:p-4 text-blue-500 break-all text-sm ${colors.inner}`}>
                                        {portfolioUrl || "Username unavailable"}
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleCopyUrl}
                                        disabled={!portfolioUrl}
                                        className={`${colors.outlineButton} border w-full lg:w-auto px-5 py-3 flex items-center justify-center gap-2 transition disabled:opacity-40`}
                                    >
                                        {copied ? (
                                            <>
                                                <Check size={17} />
                                                Copied
                                            </>
                                        ) : (
                                            <>
                                                <Copy size={17} />
                                                Copy URL
                                            </>
                                        )}
                                    </button>
                                </div>

                                <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-5">
                                    <button
                                        type="button"
                                        onClick={() => window.open(portfolioUrl, "_blank")}
                                        disabled={!portfolioUrl}
                                        className={`${colors.primaryButton} w-full sm:w-auto justify-center px-5 py-3 flex items-center gap-2 font-semibold transition disabled:opacity-40`}
                                    >
                                        <ExternalLink size={17} />
                                        Open Portfolio
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => navigate("/templates")}
                                        className={`${colors.outlineButton} border w-full sm:w-auto justify-center px-5 py-3 flex items-center gap-2 transition`}
                                    >
                                        <Palette size={17} />
                                        Change Template
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Active Template Section */}
                        <div className={`mt-5 sm:mt-6 border p-4 sm:p-6 ${colors.card}`}>
                            <div className="flex items-center gap-3">
                                <Palette className="text-purple-500 shrink-0" size={22} />

                                <h2 className="text-lg sm:text-xl font-semibold">
                                    Active Portfolio Template
                                </h2>
                            </div>

                            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div>
                                    <p className="text-lg font-semibold capitalize">
                                        {activeTemplate}
                                    </p>

                                    <p className={`${colors.muted} text-sm mt-1`}>
                                        Your selected portfolio design.
                                    </p>
                                </div>

                                <span className="border border-blue-500/30 text-blue-500 px-4 py-2 text-sm w-fit">
                                    {activeTemplate === "cyberpunk"
                                        ? "Cyberpunk Design"
                                        : "Minimalist Design"}
                                </span>
                            </div>
                        </div>

                    </div>
                )}
            </main>
        </div>
    );
}

export default Dashboard;
