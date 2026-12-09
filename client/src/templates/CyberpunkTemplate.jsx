
import ContactForm from "../components/ContactForm";
import { API_ORIGIN } from "../config/api";

const getFileUrl = (value) => {
    if (!value || typeof value !== "string") return "";

    if (/^https?:\/\//i.test(value)) {
        return value;
    }

    return `${API_ORIGIN.replace(/\/+$/, "")}${value.startsWith("/") ? "" : "/"}${value}`;
};

const displayFont = {
    fontFamily: "'Space Grotesk', sans-serif",
};

const bodyFont = {
    fontFamily: "'Sora', sans-serif",
};

const monoFont = {
    fontFamily: "'IBM Plex Mono', monospace",
};

function CyberpunkTemplate({ portfolio }) {
    const {
        user = {},
        profile = {},
        projects = [],
        skills = [],
    } = portfolio || {};

    const displayName = profile.fullName || user.name || "Developer";
    const profileImage = getFileUrl(profile.profileImage);
    const resumeUrl = getFileUrl(profile.resumeUrl);

    const socialLinks = Object.entries(profile.socialLinks || {}).filter(
        ([, url]) => url
    );

    const currentYear = new Date().getFullYear();

    return (
        <div
            className="relative min-h-screen w-full overflow-hidden bg-[#0D0D0D] text-[#f0f0e9]"
            style={bodyFont}
        >
            {/* Global background */}
            <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
                <div className="absolute -right-48 -top-48 h-[550px] w-[550px] rounded-full bg-[#3B82F6]/[0.055] blur-[150px]" />
                <div className="absolute -bottom-64 -left-48 h-[550px] w-[550px] rounded-full bg-[#3B82F6]/[0.035] blur-[160px]" />

                <div
                    className="absolute inset-0 opacity-[0.035]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
                        backgroundSize: "65px 65px",
                    }}
                />
            </div>

            {/* Navigation */}
            <header className="relative z-20 border-b border-white/10">
                <nav className="mx-auto flex max-w-[1440px] items-center justify-between gap-5 px-5 py-5 sm:px-8 lg:px-14">
                    <a
                        href="#home"
                        className="group flex items-center gap-2"
                        style={displayFont}
                    >
                        <span className="flex h-9 w-9 items-center justify-center bg-[#3B82F6] text-lg font-bold text-[#0D0D0D]">
                            C
                        </span>

                        <span className="text-lg font-bold tracking-tight">
                            {displayName.split(" ")[0]}
                            <span className="text-[#3B82F6]">.dev</span>
                        </span>
                    </a>

                    <div
                        className="hidden items-center gap-8 text-[11px] font-medium uppercase tracking-[0.15em] text-white/55 md:flex"
                        style={monoFont}
                    >
                        <a href="#about" className="transition hover:text-[#3B82F6]">
                            About
                        </a>
                        <a href="#skills" className="transition hover:text-[#3B82F6]">
                            Expertise
                        </a>
                        <a href="#projects" className="transition hover:text-[#3B82F6]">
                            Projects
                        </a>
                        <a href="#contact" className="transition hover:text-[#3B82F6]">
                            Contact
                        </a>
                    </div>

                    <a
                        href="#contact"
                        className="border border-[#3B82F6]/60 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#3B82F6] transition-all duration-300 hover:bg-[#3B82F6] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] sm:px-5"
                        style={monoFont}
                    >
                        Let's Talk ↗
                    </a>
                </nav>

                <div className="flex items-center gap-3 border-t border-white/[0.06] px-5 py-2.5 sm:px-8 lg:px-14">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6] shadow-[0_0_9px_#3B82F6]" />
                    <span
                        className="text-[9px] uppercase tracking-[0.2em] text-white/40"
                        style={monoFont}
                    >
                        Independent Developer / Digital Creator
                    </span>
                </div>
            </header>

            <main id="home" className="relative z-10">

                {/* Hero */}
                <section className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:px-14 lg:py-32">

                    <div className="min-w-0">
                        <div
                            className="mb-9 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#3B82F6]"
                            style={monoFont}
                        >
                            <span className="h-px w-8 bg-[#3B82F6]" />
                            Portfolio / 2026
                        </div>

                        <h1
                            className="text-[clamp(3.5rem,9vw,8.5rem)] font-bold leading-[0.82] tracking-[-0.085em]"
                            style={displayFont}
                        >
                            MAKE
                            <br />
                            <span className="text-[#3B82F6]">DIGITAL</span>
                            <br />
                            <span className="text-white/25">MATTER.</span>
                        </h1>

                        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-10">
                            <div className="shrink-0">
                                <p
                                    className="text-xs uppercase tracking-[0.15em] text-white/40"
                                    style={monoFont}
                                >
                                    The developer
                                </p>

                                <p
                                    className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
                                    style={displayFont}
                                >
                                    {displayName}
                                    <span className="text-[#3B82F6]">.</span>
                                </p>
                            </div>

                            {profile.professionalTitle && (
                                <div className="border-l border-[#3B82F6]/50 pl-5">
                                    <p
                                        className="text-xs uppercase tracking-[0.13em] text-white/40"
                                        style={monoFont}
                                    >
                                        Currently focused on
                                    </p>
                                    <p className="mt-2 max-w-xs text-sm leading-7 text-white/75">
                                        {profile.professionalTitle}
                                    </p>
                                </div>
                            )}
                        </div>

                        {profile.bio && (
                            <p className="mt-8 max-w-xl whitespace-pre-line break-words text-sm leading-8 text-white/50 sm:text-base">
                                {profile.bio}
                            </p>
                        )}

                        {profile.location && (
                            <p
                                className="mt-5 text-[10px] uppercase tracking-[0.15em] text-white/35"
                                style={monoFont}
                            >
                                Based in <span className="text-white/70">{profile.location}</span>
                            </p>
                        )}

                        <div className="mt-10 flex flex-wrap gap-3">
                            <a
                                href="#projects"
                                className="inline-flex min-h-12 items-center gap-5 border border-[#3B82F6] bg-[#3B82F6] px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#0D0D0D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D0D]"
                                style={monoFont}
                            >
                                Explore My Work
                                <span className="text-base">↗</span>
                            </a>

                            <a
                                href="#contact"
                                className="inline-flex min-h-12 items-center border border-white/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-all duration-300 hover:border-[#3B82F6] hover:bg-[#3B82F6]/10 hover:text-[#3B82F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                                style={monoFont}
                            >
                                Get In Touch
                            </a>
                        </div>

                        {socialLinks.length > 0 && (
                            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
                                {socialLinks.map(([platform, url]) => (
                                    <a
                                        key={platform}
                                        href={url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[10px] uppercase tracking-[0.13em] text-white/40 transition hover:text-[#3B82F6]"
                                        style={monoFont}
                                    >
                                        {platform} ↗
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Profile image */}
                    <div className="relative mx-auto w-full max-w-[390px] lg:ml-auto">
                        {profileImage ? (
                            <div className="relative">
                                <div className="absolute -right-4 -top-4 h-full w-full border border-[#3B82F6]/30" />

                                <div className="relative overflow-hidden border border-white/10 bg-[#111111] p-2">
                                    <img
                                        src={profileImage}
                                        alt={displayName}
                                        loading="eager"
                                        className="aspect-[4/5] w-full object-cover grayscale-[15%] transition duration-700 hover:grayscale-0"
                                        onError={(e) => {
                                            e.currentTarget.style.display = "none";
                                        }}
                                    />

                                    <div className="absolute inset-x-2 bottom-2 flex items-center justify-between bg-[#0D0D0D]/90 px-4 py-4 backdrop-blur-sm">
                                        <div>
                                            <p
                                                className="text-[9px] uppercase tracking-[0.2em] text-[#3B82F6]"
                                                style={monoFont}
                                            >
                                                Identity / 001
                                            </p>
                                            <p
                                                className="mt-1 text-sm font-semibold"
                                                style={displayFont}
                                            >
                                                {displayName}
                                            </p>
                                        </div>

                                        <span className="text-xl text-[#3B82F6]">↗</span>
                                    </div>
                                </div>

                                <div className="absolute -left-7 top-10 hidden -rotate-90 text-[9px] uppercase tracking-[0.3em] text-white/30 sm:block" style={monoFont}>
                                    Creative / Technical
                                </div>
                            </div>
                        ) : (
                            <div className="relative flex aspect-[4/5] items-center justify-center border border-white/10 bg-[#111111]">
                                <span
                                    className="text-8xl font-bold text-[#3B82F6]/20"
                                    style={displayFont}
                                >
                                    {displayName.charAt(0).toUpperCase()}
                                </span>
                                <span
                                    className="absolute bottom-5 left-5 text-[10px] uppercase tracking-widest text-white/40"
                                    style={monoFont}
                                >
                                    Digital Identity / 001
                                </span>
                            </div>
                        )}

                        <div className="mt-6 flex items-center justify-between">
                            <span
                                className="text-[9px] uppercase tracking-[0.2em] text-white/35"
                                style={monoFont}
                            >
                                Design / Develop / Deliver
                            </span>
                            <span className="h-2 w-2 bg-[#3B82F6]" />
                        </div>
                    </div>
                </section>

                {/* About */}
                <section id="about" className="border-y border-white/10 bg-white/[0.018]">
                    <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20 lg:px-14">
                        <div>
                            <p
                                className="text-[10px] uppercase tracking-[0.2em] text-[#3B82F6]"
                                style={monoFont}
                            >
                                01 / The Person
                            </p>

                            <h2
                                className="mt-5 text-5xl font-bold leading-[0.95] tracking-[-0.06em] sm:text-6xl"
                                style={displayFont}
                            >
                                BEHIND
                                <br />
                                THE <span className="text-white/30">CODE.</span>
                            </h2>
                        </div>

                        <div className="flex flex-col justify-center">
                            <div className="mb-7 h-px w-16 bg-[#3B82F6]" />

                            <p className="max-w-3xl whitespace-pre-line break-words text-base leading-9 text-white/60 sm:text-lg">
                                {profile.bio ||
                                    "I am a developer passionate about building meaningful digital experiences. Explore my work, skills and projects."}
                            </p>

                            <div className="mt-9 grid grid-cols-2 gap-6 border-t border-white/10 pt-7 sm:grid-cols-3">
                                <div>
                                    <p
                                        className="text-[9px] uppercase tracking-[0.15em] text-white/35"
                                        style={monoFont}
                                    >
                                        Projects
                                    </p>
                                    <p
                                        className="mt-2 text-3xl font-bold text-[#3B82F6]"
                                        style={displayFont}
                                    >
                                        {String(projects.length).padStart(2, "0")}
                                    </p>
                                </div>

                                <div>
                                    <p
                                        className="text-[9px] uppercase tracking-[0.15em] text-white/35"
                                        style={monoFont}
                                    >
                                        Skill Groups
                                    </p>
                                    <p
                                        className="mt-2 text-3xl font-bold"
                                        style={displayFont}
                                    >
                                        {String(skills.length).padStart(2, "0")}
                                    </p>
                                </div>

                                <div className="col-span-2 sm:col-span-1">
                                    <p
                                        className="text-[9px] uppercase tracking-[0.15em] text-white/35"
                                        style={monoFont}
                                    >
                                        Approach
                                    </p>
                                    <p
                                        className="mt-2 text-xl font-semibold"
                                        style={displayFont}
                                    >
                                        Build Different<span className="text-[#3B82F6]">.</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Skills */}
                <section id="skills" className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
                    <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                        <div>
                            <p
                                className="text-[10px] uppercase tracking-[0.2em] text-[#3B82F6]"
                                style={monoFont}
                            >
                                02 / Capabilities
                            </p>

                            <h2
                                className="mt-5 text-5xl font-bold tracking-[-0.06em] sm:text-7xl"
                                style={displayFont}
                            >
                                MY <span className="text-white/30">TOOLKIT.</span>
                            </h2>
                        </div>

                        <p className="max-w-xs text-sm leading-7 text-white/40">
                            Technologies, tools and skills I use to transform ideas into working products.
                        </p>
                    </div>

                    {skills.length > 0 ? (
                        <div className="border-t border-white/15">
                            {skills.map((group, index) => (
                                <div
                                    key={group._id || group.category || index}
                                    className="grid gap-5 border-b border-white/10 py-8 transition hover:bg-white/[0.018] sm:grid-cols-[70px_0.7fr_1.3fr] sm:items-start sm:gap-8"
                                >
                                    <span
                                        className="text-sm text-[#3B82F6]"
                                        style={monoFont}
                                    >
                                        0{index + 1}
                                    </span>

                                    <h3
                                        className="text-2xl font-semibold tracking-tight sm:text-3xl"
                                        style={displayFont}
                                    >
                                        {group.category}
                                    </h3>

                                    <div className="flex flex-wrap gap-2">
                                        {(group.skills || []).map((skill) => (
                                            <span
                                                key={skill}
                                                className="border border-white/15 px-4 py-2.5 text-xs text-white/60 transition hover:border-[#3B82F6]/60 hover:text-[#3B82F6]"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="border-y border-white/10 py-8 text-sm text-white/40">
                            Skills will appear here.
                        </p>
                    )}
                </section>

                {/* Projects */}
                <section id="projects" className="border-y border-white/10 bg-[#111111]">
                    <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
                        <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                            <div>
                                <p
                                    className="text-[10px] uppercase tracking-[0.2em] text-[#3B82F6]"
                                    style={monoFont}
                                >
                                    03 / Selected Work
                                </p>

                                <h2
                                    className="mt-5 text-5xl font-bold tracking-[-0.07em] sm:text-7xl"
                                    style={displayFont}
                                >
                                    THINGS
                                    <br />
                                    <span className="text-white/30">I'VE BUILT.</span>
                                </h2>
                            </div>

                            <div className="sm:text-right">
                                <p
                                    className="text-4xl font-bold text-[#3B82F6]"
                                    style={displayFont}
                                >
                                    {String(projects.length).padStart(2, "0")}
                                </p>
                                <p
                                    className="mt-1 text-[9px] uppercase tracking-[0.2em] text-white/40"
                                    style={monoFont}
                                >
                                    Total Projects
                                </p>
                            </div>
                        </div>

                        {projects.length > 0 ? (
                            <div className="grid gap-7 md:grid-cols-2">
                                {projects.map((project, index) => {
                                    const screenshotUrl = getFileUrl(project.screenshot);
                                    const isFeatured = index === 0;

                                    return (
                                        <article
                                            key={project._id || index}
                                            className={`group min-w-0 ${isFeatured ? "md:col-span-2" : ""}`}
                                        >
                                            <div
                                                className={`grid h-full overflow-hidden border border-white/10 bg-[#0D0D0D] transition duration-500 hover:border-[#3B82F6]/40 ${
                                                    isFeatured
                                                        ? "md:grid-cols-[1.2fr_0.8fr]"
                                                        : "grid-cols-1"
                                                }`}
                                            >
                                                <div className="relative overflow-hidden bg-[#111111]">
                                                    {screenshotUrl ? (
                                                        <img
                                                            src={screenshotUrl}
                                                            alt={`${project.title} screenshot`}
                                                            loading="lazy"
                                                            className={`w-full object-cover transition duration-700 group-hover:scale-[1.035] ${
                                                                isFeatured
                                                                    ? "aspect-[16/10] h-full min-h-[280px]"
                                                                    : "aspect-[16/10]"
                                                            }`}
                                                            onError={(e) => {
                                                                e.currentTarget.style.display = "none";
                                                            }}
                                                        />
                                                    ) : (
                                                        <div className="flex aspect-[16/10] items-center justify-center">
                                                            <span
                                                                className="text-8xl font-bold text-[#3B82F6]/20"
                                                                style={displayFont}
                                                            >
                                                                {String(index + 1).padStart(2, "0")}
                                                            </span>
                                                        </div>
                                                    )}

                                                    <span
                                                        className="absolute left-5 top-5 border border-white/20 bg-[#0D0D0D]/80 px-3 py-2 text-[9px] uppercase tracking-[0.15em] text-[#3B82F6]"
                                                        style={monoFont}
                                                    >
                                                        Project / {String(index + 1).padStart(2, "0")}
                                                    </span>
                                                </div>

                                                <div className="flex flex-col justify-between p-6 sm:p-8">
                                                    <div>
                                                        <div className="mb-5 flex items-center gap-2">
                                                            <span className="h-1.5 w-1.5 bg-[#3B82F6]" />
                                                            <span
                                                                className="text-[9px] uppercase tracking-[0.17em] text-white/40"
                                                                style={monoFont}
                                                            >
                                                                Featured Work
                                                            </span>
                                                        </div>

                                                        <h3
                                                            className={`${isFeatured ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"} break-words font-bold leading-tight tracking-[-0.05em] transition group-hover:text-[#3B82F6]`}
                                                            style={displayFont}
                                                        >
                                                            {project.title}
                                                        </h3>

                                                        {project.description && (
                                                            <p className="mt-5 whitespace-pre-line break-words text-sm leading-7 text-white/45">
                                                                {project.description}
                                                            </p>
                                                        )}

                                                        {project.techStack?.length > 0 && (
                                                            <div className="mt-6 flex flex-wrap gap-2">
                                                                {project.techStack.map((tech) => (
                                                                    <span
                                                                        key={tech}
                                                                        className="bg-white/[0.06] px-3 py-2 text-[10px] text-white/60"
                                                                    >
                                                                        {tech}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="mt-8 flex flex-wrap gap-6 border-t border-white/10 pt-5">
                                                        {project.repoLink && (
                                                            <a
                                                                href={project.repoLink}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#3B82F6] transition hover:text-white"
                                                                style={monoFont}
                                                            >
                                                                Source Code ↗
                                                            </a>
                                                        )}

                                                        {project.liveLink && (
                                                            <a
                                                                href={project.liveLink}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/60 transition hover:text-[#3B82F6]"
                                                                style={monoFont}
                                                            >
                                                                Live Preview ↗
                                                            </a>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="border border-white/10 p-8 text-sm text-white/40">
                                Projects will appear here.
                            </p>
                        )}
                    </div>
                </section>

                {/* Resume */}
                {resumeUrl && (
                    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
                        <div className="relative overflow-hidden border border-[#3B82F6]/30 bg-[#3B82F6] p-8 text-[#0D0D0D] sm:p-12 lg:p-16">
                            <div className="pointer-events-none absolute -right-12 -top-20 text-[220px] font-bold leading-none text-black/[0.055]" style={displayFont}>
                                CV
                            </div>

                            <div className="relative flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
                                <div>
                                    <p
                                        className="text-[10px] font-semibold uppercase tracking-[0.2em] text-black/55"
                                        style={monoFont}
                                    >
                                        Professional Profile / Document
                                    </p>

                                    <h2
                                        className="mt-4 text-4xl font-bold tracking-[-0.06em] sm:text-6xl"
                                        style={displayFont}
                                    >
                                        THE FULL
                                        <br />
                                        STORY.
                                    </h2>

                                    <p className="mt-4 max-w-md text-sm leading-7 text-black/65">
                                        Explore my resume, experience, qualifications and professional journey.
                                    </p>
                                </div>

                                <a
                                    href={resumeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-14 shrink-0 items-center justify-center gap-5 border border-[#3B82F6] bg-[#3B82F6] px-7 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#0D0D0D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D0D]"
                                    style={monoFont}
                                >
                                    View Resume
                                    <span className="text-lg">↗</span>
                                </a>
                            </div>
                        </div>
                    </section>
                )}

                {/* Contact */}
                <section id="contact" className="border-t border-white/10">
                    <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-14">
                        <div>
                            <p
                                className="text-[10px] uppercase tracking-[0.2em] text-[#3B82F6]"
                                style={monoFont}
                            >
                                04 / Start A Conversation
                            </p>

                            <h2
                                className="mt-6 text-6xl font-bold leading-[0.9] tracking-[-0.07em] sm:text-8xl"
                                style={displayFont}
                            >
                                HAVE AN
                                <br />
                                <span className="text-[#3B82F6]">IDEA?</span>
                                <br />
                                LET'S
                                <br />
                                BUILD.
                            </h2>

                            <p className="mt-8 max-w-sm text-sm leading-8 text-white/45">
                                Have a project, collaboration or opportunity in mind? Send me a message. Let's make something meaningful.
                            </p>

                            {socialLinks.length > 0 && (
                                <div className="mt-10 border-t border-white/10 pt-6">
                                    <p
                                        className="mb-5 text-[9px] uppercase tracking-[0.2em] text-white/35"
                                        style={monoFont}
                                    >
                                        Find Me Elsewhere
                                    </p>

                                    <div className="flex flex-wrap gap-x-6 gap-y-4">
                                        {socialLinks.map(([platform, url]) => (
                                            <a
                                                key={platform}
                                                href={url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-xs capitalize text-white/60 transition hover:text-[#3B82F6]"
                                            >
                                                {platform} ↗
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="min-w-0 border border-[#3B82F6]/25 bg-[#111111] p-5 sm:p-8 lg:p-10 shadow-[0_0_35px_rgba(59,130,246,0.06)]">
                            <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5">
                                <p
                                    className="text-xs font-semibold uppercase tracking-[0.15em]"
                                    style={monoFont}
                                >
                                    Send A Message
                                </p>

                                <span
                                    className="text-[9px] uppercase tracking-widest text-[#3B82F6]"
                                    style={monoFont}
                                >
                                    Online / 001
                                </span>
                            </div>

                            <ContactForm username={user.username} variant="dark" />
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="relative z-10 border-t border-white/10">
                <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-5 px-5 py-8 sm:px-8 md:flex-row md:items-center lg:px-14">
                    <a
                        href="#home"
                        className="text-xl font-bold tracking-tight"
                        style={displayFont}
                    >
                        {displayName}
                        <span className="text-[#3B82F6]">.</span>
                    </a>

                    <p
                        className="text-[9px] uppercase tracking-[0.15em] text-white/35"
                        style={monoFont}
                    >
                        © {currentYear} {displayName}. All rights reserved.
                    </p>

                    <p
                        className="text-[9px] uppercase tracking-[0.15em] text-[#3B82F6]/70"
                        style={monoFont}
                    >
                        Designed & Built With CodeFolio ↗
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default CyberpunkTemplate;
