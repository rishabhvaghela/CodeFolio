
import { Link } from "react-router-dom";
import {
    ArrowRight,
    ArrowUpRight,
    Check,
    Code2,
    Globe,
    Layers3,
    LayoutTemplate,
    Palette,
    Sparkles,
    Zap,
    Menu,
    X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useTheme } from "../context/ThemeContext";

const SITE_URL = (
    import.meta.env.VITE_SITE_URL ||
    window.location.origin
).replace(/\/+$/, "");

const HOME_URL = `${SITE_URL}/`;

const SEO_TITLE = "CodeFolio | Developer Portfolio Builder";

const SEO_DESCRIPTION =
    "Create your professional developer portfolio with CodeFolio. Showcase your projects, skills, experience, and resume using customizable portfolio templates.";

const OG_DESCRIPTION =
    "Build and share your professional developer portfolio with CodeFolio.";

function HomePageSEO() {
    return (
        <Helmet>
            <title>{SEO_TITLE}</title>

            <meta
                name="description"
                content={SEO_DESCRIPTION}
            />

            <meta name="robots" content="index, follow" />

            <link rel="canonical" href={HOME_URL} />

            {/* Open Graph */}
            <meta property="og:type" content="website" />
            <meta property="og:site_name" content="CodeFolio" />
            <meta property="og:title" content={SEO_TITLE} />
            <meta
                property="og:description"
                content={OG_DESCRIPTION}
            />
            <meta property="og:url" content={HOME_URL} />

            {/* Twitter Cards */}
            <meta
                name="twitter:card"
                content="summary_large_image"
            />
            <meta name="twitter:title" content={SEO_TITLE} />
            <meta
                name="twitter:description"
                content={OG_DESCRIPTION}
            />
        </Helmet>
    );
}

const features = [
    {
        icon: LayoutTemplate,
        title: "Beautiful Templates",
        description:
            "Choose from professionally designed portfolio layouts that make your work stand out.",
    },
    {
        icon: Layers3,
        title: "Simple Portfolio Builder",
        description:
            "Manage your profile, projects, skills and social links from one simple dashboard.",
    },
    {
        icon: Globe,
        title: "Your Own Public URL",
        description:
            "Share your professional portfolio with a clean, personalized username link.",
    },
    {
        icon: Zap,
        title: "Ready in Minutes",
        description:
            "No need to build a website from scratch. Add your details and publish your portfolio.",
    },
];

// LANDING PAGE SKELETON
function LandingPageSkeleton({ isDark }) {
    const surface = isDark ? "bg-[#171717]" : "bg-gray-200";
    const card = isDark ? "bg-[#0d0d0d]" : "bg-white";
    const border = isDark ? "border-white/10" : "border-gray-200";

    const Skeleton = ({ className = "" }) => (
        <div className={`animate-pulse ${surface} ${className}`} />
    );

    return (
        <main
            className={`min-h-screen ${isDark ? "bg-[#080808]" : "bg-gray-50"
                }`}
        >
            {/* NAVBAR SKELETON */}
            <header className={`border-b ${border}`}>
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
                    <div className="flex items-center gap-3">
                        <Skeleton className="h-10 w-10" />
                        <Skeleton className="h-6 w-28" />
                    </div>

                    <div className="hidden items-center gap-9 md:flex">
                        {[1, 2, 3].map((item) => (
                            <Skeleton key={item} className="h-4 w-20" />
                        ))}
                    </div>

                    <div className="hidden items-center gap-5 md:flex">
                        <Skeleton className="h-4 w-12" />
                        <Skeleton className="h-11 w-32" />
                    </div>

                    <Skeleton className="h-7 w-7 md:hidden" />
                </div>
            </header>

            {/* HERO SKELETON */}
            <section className={`border-b ${border}`}>
                <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
                    <div>
                        <Skeleton className="mb-8 h-9 w-64" />

                        <Skeleton className="h-16 w-full max-w-lg" />
                        <Skeleton className="mt-3 h-16 w-4/5 max-w-lg" />
                        <Skeleton className="mt-3 h-16 w-3/4 max-w-lg" />

                        <Skeleton className="mt-8 h-5 w-full max-w-xl" />
                        <Skeleton className="mt-3 h-5 w-4/5 max-w-xl" />
                        <Skeleton className="mt-3 h-5 w-3/5 max-w-xl" />

                        <div className="mt-10 flex flex-wrap gap-4">
                            <Skeleton className="h-14 w-52" />
                            <Skeleton className="h-14 w-52" />
                        </div>

                        <div className="mt-12 flex gap-7">
                            <Skeleton className="h-4 w-36" />
                            <Skeleton className="h-4 w-36" />
                        </div>
                    </div>

                    {/* PORTFOLIO PREVIEW */}
                    <div className={`border ${border} ${card} p-7 sm:p-9`}>
                        <div className="mb-8 flex items-center gap-4">
                            <Skeleton className="h-16 w-16" />

                            <div className="flex-1">
                                <Skeleton className="h-5 w-40" />
                                <Skeleton className="mt-3 h-4 w-32" />
                            </div>
                        </div>

                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="mt-4 h-4 w-full" />
                        <Skeleton className="mt-3 h-4 w-4/5" />

                        <div className="mt-9">
                            <Skeleton className="mb-5 h-4 w-36" />

                            <div className="grid grid-cols-2 gap-3">
                                {[1, 2].map((item) => (
                                    <div
                                        key={item}
                                        className={`border ${border} p-4`}
                                    >
                                        <Skeleton className="mb-5 h-20 w-full" />
                                        <Skeleton className="h-4 w-3/4" />
                                        <Skeleton className="mt-3 h-3 w-1/2" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <Skeleton className="mt-8 h-px w-full" />
                    </div>
                </div>
            </section>

            {/* FEATURES SKELETON */}
            <section className={`border-b ${border}`}>
                <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
                    <Skeleton className="h-4 w-44" />
                    <Skeleton className="mt-5 h-10 w-full max-w-2xl" />
                    <Skeleton className="mt-5 h-4 w-full max-w-xl" />

                    <div className="mt-14 grid gap-px sm:grid-cols-2 lg:grid-cols-4">
                        {[1, 2, 3, 4].map((item) => (
                            <div
                                key={item}
                                className={`border ${border} ${card} p-7`}
                            >
                                <Skeleton className="mb-8 h-12 w-12" />
                                <Skeleton className="h-5 w-3/4" />
                                <Skeleton className="mt-5 h-4 w-full" />
                                <Skeleton className="mt-3 h-4 w-5/6" />
                                <Skeleton className="mt-3 h-4 w-2/3" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TEMPLATES SKELETON */}
            <section className={`border-b ${border}`}>
                <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
                    <Skeleton className="h-4 w-36" />
                    <Skeleton className="mt-5 h-10 w-full max-w-lg" />
                    <Skeleton className="mt-5 h-4 w-full max-w-xl" />

                    <div className="mt-14 grid gap-7 md:grid-cols-2">
                        {[1, 2].map((item) => (
                            <div
                                key={item}
                                className={`border ${border} ${card} p-5`}
                            >
                                <Skeleton className="h-64 w-full" />
                                <Skeleton className="mt-6 h-5 w-32" />
                                <Skeleton className="mt-3 h-4 w-48" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS SKELETON */}
            <section className={`border-b ${border}`}>
                <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
                    <Skeleton className="mx-auto h-4 w-36" />
                    <Skeleton className="mx-auto mt-5 h-10 w-full max-w-xl" />

                    <div className="mt-16 grid gap-10 md:grid-cols-3">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className={`border-t ${border} pt-7`}
                            >
                                <Skeleton className="h-4 w-12" />
                                <Skeleton className="mt-6 h-6 w-3/4" />
                                <Skeleton className="mt-4 h-4 w-full" />
                                <Skeleton className="mt-3 h-4 w-4/5" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA SKELETON */}
            <section className="px-6 py-28 text-center">
                <Skeleton className="mx-auto h-14 w-14" />
                <Skeleton className="mx-auto mt-8 h-12 w-full max-w-xl" />
                <Skeleton className="mx-auto mt-4 h-12 w-full max-w-md" />
                <Skeleton className="mx-auto mt-6 h-4 w-full max-w-lg" />
                <Skeleton className="mx-auto mt-9 h-14 w-48" />
            </section>

            {/* FOOTER SKELETON */}
            <footer className={`border-t ${border}`}>
                <div className="mx-auto flex max-w-7xl flex-col gap-7 px-6 py-9 sm:flex-row sm:items-center sm:justify-between lg:px-10">
                    <Skeleton className="h-9 w-36" />
                    <Skeleton className="h-4 w-64" />
                    <Skeleton className="h-4 w-40" />
                </div>
            </footer>
        </main>
    );
}

function LandingPage() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    const { theme } = useTheme();
    const isDark = theme === "dark";

    // SHOW SKELETON ON EVERY PAGE MOUNT / RELOAD
    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 600);

        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <>
                <HomePageSEO />
                <LandingPageSkeleton isDark={isDark} />
            </>
        );
    }

    const colors = {
        background: isDark ? "bg-[#080808]" : "bg-gray-50",
        surface: isDark ? "bg-[#0d0d0d]" : "bg-white",
        elevated: isDark ? "bg-[#111111]" : "bg-white",
        card: isDark ? "bg-[#0d0d0d]" : "bg-white",
        text: isDark ? "text-white" : "text-gray-900",
        muted: isDark ? "text-gray-400" : "text-gray-600",
        subtle: isDark ? "text-gray-500" : "text-gray-500",
        border: isDark ? "border-white/10" : "border-gray-200",
        hover: isDark ? "hover:bg-white/5" : "hover:bg-gray-100",
        nav: isDark ? "bg-[#080808]/95" : "bg-white/95",
        primaryButton: "bg-blue-600 text-white hover:bg-blue-700",
        accent: "text-blue-500",
        accentBg: isDark ? "bg-blue-500/10" : "bg-blue-50",
        accentBorder: isDark
            ? "border-blue-500/30"
            : "border-blue-200",
    };

    const closeMenu = () => setMenuOpen(false);

    return (
        <>
            <HomePageSEO />

            <main
                className={`min-h-screen ${colors.background} ${colors.text} transition-colors duration-200`}
            >
                {/* NAVBAR */}
                <header
                    className={`sticky top-0 z-50 border-b ${colors.border} ${colors.nav} backdrop-blur-xl`}
                >
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
                        <Link to="/" className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center bg-blue-600 text-white">
                                <Code2 size={23} strokeWidth={2.5} />
                            </div>

                            <span className="text-xl font-bold tracking-tight">
                                Code<span className="text-blue-500">Folio</span>
                            </span>
                        </Link>

                        <nav className={`hidden items-center gap-9 text-sm md:flex ${colors.muted}`}>
                            <a href="#features" className="transition hover:text-blue-500">
                                Features
                            </a>
                            <a href="#templates" className="transition hover:text-blue-500">
                                Templates
                            </a>
                            <a href="#how-it-works" className="transition hover:text-blue-500">
                                How it works
                            </a>
                        </nav>

                        <div className="hidden items-center gap-5 md:flex">
                            <Link
                                to="/login"
                                className={`text-sm font-medium transition hover:text-blue-500 ${colors.muted}`}
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold transition ${colors.primaryButton}`}
                            >
                                Get Started
                                <ArrowUpRight size={16} />
                            </Link>
                        </div>

                        <button
                            type="button"
                            onClick={() => setMenuOpen(!menuOpen)}
                            className={`md:hidden ${colors.text}`}
                            aria-label="Toggle navigation"
                            aria-expanded={menuOpen}
                        >
                            {menuOpen ? <X size={25} /> : <Menu size={25} />}
                        </button>
                    </div>

                    {menuOpen && (
                        <div className={`border-t ${colors.border} ${colors.surface} px-6 py-6 md:hidden`}>
                            <div className={`flex flex-col gap-5 text-sm ${colors.muted}`}>
                                <a href="#features" onClick={closeMenu}>Features</a>
                                <a href="#templates" onClick={closeMenu}>Templates</a>
                                <a href="#how-it-works" onClick={closeMenu}>How it works</a>

                                <Link to="/login" onClick={closeMenu}>
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    onClick={closeMenu}
                                    className={`px-5 py-3 text-center font-semibold ${colors.primaryButton}`}
                                >
                                    Create your portfolio
                                </Link>
                            </div>
                        </div>
                    )}
                </header>

                {/* HERO */}
                <section className={`relative overflow-hidden border-b ${colors.border}`}>
                    <div
                        className={`pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full blur-[140px] ${isDark ? "bg-blue-500/[0.07]" : "bg-blue-500/[0.06]"
                            }`}
                    />

                    <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
                        <div>
                            <div className={`mb-8 inline-flex items-center gap-2 border ${colors.accentBorder} ${colors.accentBg} px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-500`}>
                                <Sparkles size={14} />
                                Your work deserves to be seen
                            </div>

                            <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                                Your code.
                                <br />
                                Your story.
                                <br />
                                <span className="text-blue-500">
                                    Your portfolio.
                                </span>
                            </h1>

                            <p className={`mt-8 max-w-xl text-base leading-8 sm:text-lg ${colors.muted}`}>
                                Build a professional developer portfolio without
                                starting from scratch. Showcase your projects,
                                skills and experience in one beautiful place.
                            </p>

                            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                                <Link
                                    to="/register"
                                    className={`inline-flex items-center justify-center gap-3 px-7 py-4 font-semibold transition ${colors.primaryButton}`}
                                >
                                    Build your portfolio
                                    <ArrowRight size={19} />
                                </Link>

                                <Link
                                    to="/login"
                                    className={`inline-flex items-center justify-center gap-2 border ${colors.border} px-7 py-4 font-semibold transition ${colors.hover}`}
                                >
                                    Already a member? Login
                                </Link>
                            </div>

                            <div className={`mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm ${colors.subtle}`}>
                                <span className="flex items-center gap-2">
                                    <Check size={16} className="text-blue-500" />
                                    Easy to customize
                                </span>
                                <span className="flex items-center gap-2">
                                    <Check size={16} className="text-blue-500" />
                                    No coding required
                                </span>
                            </div>
                        </div>

                        {/* PORTFOLIO PREVIEW */}
                        <div className="relative mx-auto w-full max-w-xl">
                            <div className={`absolute -inset-5 blur-2xl ${isDark ? "bg-blue-500/[0.06]" : "bg-blue-500/[0.05]"}`} />

                            <div className={`relative border ${colors.border} ${colors.surface} shadow-2xl`}>
                                <div className={`flex items-center justify-between border-b ${colors.border} px-5 py-4`}>
                                    <div className="flex gap-2">
                                        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                                    </div>

                                    <span className={`text-xs ${colors.subtle}`}>
                                        yourname.codefolio.dev
                                    </span>

                                    <Globe size={15} className={colors.subtle} />
                                </div>

                                <div className="p-7 sm:p-9">
                                    <div className="mb-8 flex items-center gap-4">
                                        <div className={`flex h-16 w-16 items-center justify-center border ${colors.accentBorder} ${colors.accentBg} text-2xl font-bold text-blue-500`}>
                                            JD
                                        </div>

                                        <div>
                                            <p className="text-xl font-bold">
                                                John Developer
                                            </p>
                                            <p className={`mt-1 text-sm ${colors.subtle}`}>
                                                Full Stack Developer
                                            </p>
                                        </div>
                                    </div>

                                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-500">
                                        About me
                                    </p>

                                    <p className={`mt-3 max-w-md text-sm leading-7 ${colors.muted}`}>
                                        I build modern web applications and
                                        enjoy turning complex problems into
                                        simple, useful experiences.
                                    </p>

                                    <div className="mt-9">
                                        <div className="mb-4 flex items-center justify-between">
                                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-500">
                                                Featured projects
                                            </p>
                                            <span className={`text-xs ${colors.subtle}`}>
                                                01 — 02
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div className={`border ${colors.border} ${colors.elevated} p-4`}>
                                                <div className={`mb-5 flex h-20 items-center justify-center ${colors.accentBg}`}>
                                                    <Code2 size={30} className="text-blue-500" />
                                                </div>
                                                <p className="font-semibold">Dev Dashboard</p>
                                                <p className={`mt-1 text-xs ${colors.subtle}`}>
                                                    React · Node.js
                                                </p>
                                            </div>

                                            <div className={`border ${colors.border} ${colors.elevated} p-4`}>
                                                <div className={`mb-5 flex h-20 items-center justify-center ${isDark ? "bg-white/5" : "bg-gray-100"}`}>
                                                    <Layers3 size={30} className={colors.muted} />
                                                </div>
                                                <p className="font-semibold">Task Manager</p>
                                                <p className={`mt-1 text-xs ${colors.subtle}`}>
                                                    JavaScript · MongoDB
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className={`mt-7 flex items-center justify-between border-t ${colors.border} pt-5`}>
                                        <span className={`text-xs ${colors.subtle}`}>
                                            Built with CodeFolio
                                        </span>
                                        <div className={`flex gap-3 ${colors.muted}`}>
                                            <Code2 size={17} />
                                            <Globe size={17} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className={`absolute -bottom-7 -left-5 hidden border ${colors.border} ${colors.elevated} px-5 py-4 shadow-xl sm:block`}>
                                <div className="flex items-center gap-3">
                                    <div className={`flex h-9 w-9 items-center justify-center ${colors.primaryButton}`}>
                                        <Sparkles size={18} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold">
                                            Your personal brand
                                        </p>
                                        <p className={`text-xs ${colors.subtle}`}>
                                            One link. All your work.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FEATURES */}
                <section id="features" className={`border-b ${colors.border}`}>
                    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
                        <div className="max-w-2xl">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-500">
                                Everything in one place
                            </p>

                            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
                                A portfolio platform built for developers.
                            </h2>

                            <p className={`mt-5 leading-7 ${colors.muted}`}>
                                Spend less time building your website and more
                                time building things worth showcasing.
                            </p>
                        </div>

                        <div className={`mt-14 grid gap-px border ${colors.border} ${isDark ? "bg-white/10" : "bg-gray-200"} sm:grid-cols-2 lg:grid-cols-4`}>
                            {features.map((feature) => {
                                const Icon = feature.icon;

                                return (
                                    <div
                                        key={feature.title}
                                        className={`${colors.card} p-7 transition ${colors.hover}`}
                                    >
                                        <div className={`mb-8 flex h-12 w-12 items-center justify-center border ${colors.accentBorder} ${colors.accentBg} text-blue-500`}>
                                            <Icon size={23} />
                                        </div>

                                        <h3 className="text-lg font-bold">
                                            {feature.title}
                                        </h3>

                                        <p className={`mt-4 text-sm leading-7 ${colors.subtle}`}>
                                            {feature.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* TEMPLATES */}
                <section
                    id="templates"
                    className={`border-b ${colors.border} ${isDark ? "bg-[#0b0b0b]" : "bg-gray-100"}`}
                >
                    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
                        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-500">
                                    Find your style
                                </p>

                                <h2 className="mt-5 text-3xl font-bold sm:text-5xl">
                                    Two styles. One identity.
                                </h2>

                                <p className={`mt-5 max-w-xl leading-7 ${colors.muted}`}>
                                    Pick a visual direction that represents
                                    your personality and professional work.
                                </p>
                            </div>

                            <Link
                                to="/register"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-500 transition hover:text-blue-400"
                            >
                                Create your portfolio
                                <ArrowUpRight size={17} />
                            </Link>
                        </div>

                        <div className="mt-14 grid gap-7 md:grid-cols-2">
                            {/* MINIMALIST */}
                            <div className={`border ${colors.border} ${colors.surface} p-5`}>
                                <div className="flex min-h-64 flex-col justify-between border border-gray-200 bg-[#f5f5f5] p-7 text-black sm:p-10">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-bold">J.D.</span>
                                        <span className="text-xs text-gray-500">
                                            PORTFOLIO / 2026
                                        </span>
                                    </div>

                                    <div>
                                        <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
                                            Developer & Creator
                                        </p>

                                        <h3 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
                                            Less noise.
                                            <br />
                                            More impact.
                                        </h3>

                                        <div className="mt-6 h-px w-full bg-black/20" />

                                        <p className="mt-3 text-xs text-gray-500">
                                            Selected work · About · Contact
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-5">
                                    <div>
                                        <h3 className="font-bold">Minimalist</h3>
                                        <p className={`mt-1 text-sm ${colors.subtle}`}>
                                            Clean, elegant and focused.
                                        </p>
                                    </div>

                                    <span className={`border ${colors.border} px-3 py-2 text-xs ${colors.subtle}`}>
                                        TEMPLATE 01
                                    </span>
                                </div>
                            </div>

                            {/* CYBERPUNK */}
                            <div className={`border ${colors.border} ${colors.surface} p-5`}>
                                <div className="flex min-h-64 flex-col justify-between border border-blue-500/20 bg-[#080d16] p-7 text-white sm:p-10">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-bold text-blue-400">
                                            {"<JD />"}
                                        </span>

                                        <span className="text-xs text-blue-400/60">
                                            SYSTEM ONLINE
                                        </span>
                                    </div>

                                    <div>
                                        <p className="text-xs uppercase tracking-[0.2em] text-blue-400">
                                            Full Stack Developer
                                        </p>

                                        <h3 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
                                            BUILD
                                            <br />
                                            <span className="text-blue-400">
                                                THE FUTURE_
                                            </span>
                                        </h3>

                                        <div className="mt-6 h-px w-full bg-blue-400/20" />

                                        <p className="mt-3 text-xs text-gray-500">
                                            PROJECTS // SKILLS // CONTACT
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-5">
                                    <div>
                                        <h3 className="font-bold">Cyberpunk</h3>
                                        <p className={`mt-1 text-sm ${colors.subtle}`}>
                                            Bold, futuristic and expressive.
                                        </p>
                                    </div>

                                    <span className={`border ${colors.border} px-3 py-2 text-xs ${colors.subtle}`}>
                                        TEMPLATE 02
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* HOW IT WORKS */}
                <section id="how-it-works" className={`border-b ${colors.border}`}>
                    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
                        <div className="text-center">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-500">
                                Simple process
                            </p>

                            <h2 className="mt-5 text-3xl font-bold sm:text-5xl">
                                From developer to discoverable.
                            </h2>
                        </div>

                        <div className="mt-16 grid gap-10 md:grid-cols-3">
                            {[
                                ["01", "Create your account", "Sign up and set up your developer profile."],
                                ["02", "Add your work", "Showcase your projects, skills and experience."],
                                ["03", "Publish and share", "Choose a template and share your portfolio link."],
                            ].map(([number, title, description]) => (
                                <div
                                    key={number}
                                    className={`border-t ${colors.border} pt-7`}
                                >
                                    <span className="text-sm font-bold text-blue-500">
                                        / {number}
                                    </span>

                                    <h3 className="mt-5 text-xl font-bold">
                                        {title}
                                    </h3>

                                    <p className={`mt-3 leading-7 ${colors.subtle}`}>
                                        {description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="relative overflow-hidden">
                    <div
                        className={`pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full blur-[120px] ${isDark ? "bg-blue-500/10" : "bg-blue-500/[0.07]"
                            }`}
                    />

                    <div className="relative mx-auto max-w-5xl px-6 py-28 text-center">
                        <div className={`mx-auto flex h-14 w-14 items-center justify-center ${colors.primaryButton}`}>
                            <Palette size={26} />
                        </div>

                        <h2 className="mt-8 text-4xl font-bold tracking-tight sm:text-6xl">
                            Make your work
                            <br />
                            <span className="text-blue-500">
                                impossible to ignore.
                            </span>
                        </h2>

                        <p className={`mx-auto mt-6 max-w-xl leading-7 ${colors.muted}`}>
                            Your next opportunity could start with a better
                            portfolio. Build yours with CodeFolio.
                        </p>

                        <Link
                            to="/register"
                            className={`mt-9 inline-flex items-center gap-3 px-8 py-4 font-semibold transition ${colors.primaryButton}`}
                        >
                            Get started for free
                            <ArrowRight size={19} />
                        </Link>
                    </div>
                </section>

                {/* FOOTER */}
                <footer className={`border-t ${colors.border}`}>
                    <div className="mx-auto flex max-w-7xl flex-col gap-7 px-6 py-9 sm:flex-row sm:items-center sm:justify-between lg:px-10">
                        <Link to="/" className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center bg-blue-600 text-white">
                                <Code2 size={20} />
                            </div>

                            <span className="font-bold">
                                Code<span className="text-blue-500">Folio</span>
                            </span>
                        </Link>

                        <p className={`text-sm ${colors.subtle}`}>
                            © {new Date().getFullYear()} CodeFolio. Built for developers.
                        </p>

                        <div className={`flex gap-6 text-sm ${colors.muted}`}>
                            <Link to="/login" className="transition hover:text-blue-500">
                                Login
                            </Link>

                            <Link to="/register" className="transition hover:text-blue-500">
                                Register
                            </Link>

                            <Link
                                to="/contact"
                                state={{ from: "/" }}
                                className="transition hover:text-blue-500"
                            >
                                Contact
                            </Link>
                        </div>
                    </div>
                </footer>
            </main>
        </>
    );
}

export default LandingPage;
