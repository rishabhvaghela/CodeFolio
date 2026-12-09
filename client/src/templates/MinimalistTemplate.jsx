
import ContactForm from "../components/ContactForm";
import { API_ORIGIN } from "../config/api";

const getFileUrl = (value) => {
    if (!value || typeof value !== "string") return "";
    if (/^https?:\/\//i.test(value)) return value;

    return `${API_ORIGIN.replace(/\/+$/, "")}${value.startsWith("/") ? "" : "/"}${value}`;
};

function MinimalistTemplate({ portfolio }) {
    const {
        user,
        profile,
        projects = [],
        skills = [],
    } = portfolio;

    const displayName = profile?.fullName || user.name || "Your Name";
    const profileImage = getFileUrl(profile?.profileImage);
    const resumeUrl = getFileUrl(profile?.resumeUrl);

    const socialLinks = Object.entries(profile?.socialLinks || {})
        .filter(([, url]) => url);

    const initials = displayName
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join("")
        .toUpperCase();

    return (
        <main className="min-h-screen overflow-hidden bg-[#f7f6f2] text-[#20201e] selection:bg-blue-200 selection:text-blue-950">

            {/* NAVIGATION */}
            <header className="relative z-20 border-b border-black/10">
                <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 md:px-12 lg:px-20">

                    <a href="#home" className="group flex items-center gap-2">
                        <span className="font-serif text-2xl font-bold tracking-tight">
                            {displayName.split(" ")[0]}
                            <span className="text-blue-600">.</span>
                        </span>
                    </a>

                    <div className="hidden items-center gap-9 text-xs font-semibold uppercase tracking-[0.16em] text-[#686761] md:flex">
                        <a href="#about" className="transition-colors hover:text-blue-600">About</a>
                        <a href="#expertise" className="transition-colors hover:text-blue-600">Expertise</a>
                        <a href="#projects" className="transition-colors hover:text-blue-600">Projects</a>
                    </div>

                    <a
                        href="#contact"
                        className="group flex items-center gap-3 border border-[#20201e] px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                    >
                        Let's Talk
                        <span className="transition-transform group-hover:translate-x-1">↗</span>
                    </a>
                </nav>
            </header>

            {/* HERO */}
            <section id="home" className="relative mx-auto max-w-[1440px] px-6 pb-24 pt-20 md:px-12 md:pb-32 md:pt-28 lg:px-20">

                <div className="mb-10 flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-blue-600"></span>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#77766f]">
                        Portfolio / {new Date().getFullYear()}
                    </p>
                </div>

                <div className="grid items-center gap-16 lg:grid-cols-[1.25fr_0.75fr]">

                    <div className="relative z-10">
                        <p className="mb-5 text-sm font-medium text-blue-600">
                            Hello, I'm {displayName}.
                        </p>

                        <h1 className="max-w-4xl font-serif text-[clamp(3.8rem,9vw,8.5rem)] leading-[0.88] tracking-[-0.065em]">
                            Creating
                            <br />
                            <span className="italic text-blue-600">digital</span>
                            <br />
                            experiences<span className="text-blue-600">.</span>
                        </h1>

                        <div className="mt-12 grid gap-8 border-t border-black/15 pt-7 sm:grid-cols-[1fr_1fr]">

                            <div>
                                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#898880]">
                                    My Profession
                                </p>
                                <p className="text-lg font-medium">
                                    {profile?.professionalTitle || "Developer & Creative Thinker"}
                                </p>

                                {profile?.location && (
                                    <p className="mt-2 text-sm text-[#77766f]">
                                        Based in {profile.location}
                                    </p>
                                )}
                            </div>

                            <div>
                                <p className="mb-4 text-sm leading-7 text-[#77766f]">
                                    I enjoy building meaningful digital experiences
                                    through thoughtful design, technology and creativity.
                                </p>

                                <div className="flex flex-wrap gap-3">
                                    <a
                                        href="#projects"
                                        className="inline-flex items-center gap-3 bg-blue-600 px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:bg-blue-700">
                                        Explore Work <span>↗</span>
                                    </a>

                                    <a
                                        href="#about"
                                        className="inline-flex items-center gap-2 border border-black/20 px-6 py-4 text-xs font-semibold uppercase tracking-wider transition-colors hover:border-blue-600 hover:text-blue-600"
                                    >
                                        About Me
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* PORTRAIT */}
                    <div className="relative mx-auto w-full max-w-[470px] lg:ml-auto">
                        <div className="absolute -right-4 -top-4 h-full w-full border border-blue-600/40"></div>

                        <div className="relative aspect-[4/5] overflow-hidden bg-[#e8e6df]">
                            {profileImage ? (
                                <img
                                    src={profileImage}
                                    alt={displayName}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center">
                                    <span className="font-serif text-8xl text-[#20201e]/20">
                                        {initials}
                                    </span>
                                </div>
                            )}

                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-8 pt-24">
                                <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/70">
                                    The Person Behind The Work
                                </p>
                                <p className="mt-2 font-serif text-3xl text-white">
                                    {displayName}
                                </p>
                            </div>
                        </div>

                        <div className="absolute -bottom-9 -left-9 hidden h-24 w-24 items-center justify-center rounded-full border border-blue-600 bg-[#f7f6f2] md:flex">
                            <span className="text-4xl text-blue-600">✳</span>
                        </div>

                        <p className="mt-8 text-right text-[10px] font-medium uppercase tracking-[0.22em] text-[#898880]">
                            Scroll to explore ↓
                        </p>
                    </div>
                </div>

                <div className="pointer-events-none absolute bottom-0 left-6 hidden font-serif text-[12rem] leading-none text-black/[0.025] lg:block">
                    01
                </div>
            </section>

            {/* ABOUT */}
            <section id="about" className="border-y border-black/10 bg-[#eeede7]">
                <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-24 md:px-12 md:py-32 lg:grid-cols-[0.7fr_1.3fr] lg:px-20">

                    <div>
                        <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-600">
                            01 / Introduction
                        </p>

                        <h2 className="font-serif text-5xl leading-tight tracking-tight md:text-6xl">
                            A little
                            <br />
                            about <span className="italic">me.</span>
                        </h2>
                    </div>

                    <div>
                        <p className="font-serif text-2xl leading-[1.65] text-[#373630] md:text-3xl">
                            {profile?.bio ||
                                "I'm passionate about technology, creative problem-solving and building digital experiences that make a difference."}
                        </p>

                        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-black/15 pt-7">
                            {socialLinks.map(([platform, url]) => (
                                <a
                                    key={platform}
                                    href={url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-xs font-semibold uppercase tracking-[0.14em] text-[#77766f] transition-colors hover:text-blue-600"
                                >
                                    {platform} ↗
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* EXPERTISE */}
            <section id="expertise" className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-32 lg:px-20">

                <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-600">
                            02 / What I Do
                        </p>
                        <h2 className="font-serif text-5xl tracking-tight md:text-7xl">
                            My <span className="italic">expertise.</span>
                        </h2>
                    </div>

                    <p className="max-w-sm text-sm leading-7 text-[#77766f]">
                        A collection of technologies and skills I use to turn
                        ideas into functional digital products.
                    </p>
                </div>

                {skills.length > 0 ? (
                    <div className="grid border-l border-t border-black/15 sm:grid-cols-2 lg:grid-cols-3">
                        {skills.map((group, index) => (
                            <div
                                key={group._id || index}
                                className="group border-b border-r border-black/15 p-7 transition-colors duration-300 hover:bg-[#eeede7] md:p-9"
                            >
                                <div className="mb-12 flex items-center justify-between">
                                    <span className="font-mono text-xs text-blue-600">
                                        0{index + 1}
                                    </span>
                                    <span className="text-xl text-[#aaa99f] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-600">
                                        ↗
                                    </span>
                                </div>

                                <h3 className="mb-6 font-serif text-2xl">
                                    {group.category}
                                </h3>

                                <div className="flex flex-wrap gap-2">
                                    {(group.skills || []).map((skill, skillIndex) => (
                                        <span
                                            key={skillIndex}
                                            className="border border-black/15 px-3 py-2 text-xs text-[#66655f] transition-colors group-hover:border-blue-600/40"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="border border-black/10 p-8 text-sm text-[#77766f]">
                        Skills will appear here once added to the profile.
                    </p>
                )}
            </section>


            {/* PROJECTS */}
            <section id="projects" className="bg-[#f7f6f2] text-[#20201e]">
                <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-32 lg:px-20">

                    <div className="mb-20 flex flex-col justify-between gap-8 md:flex-row md:items-end">
                        <div>
                            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-600">
                                03 / Selected Work
                            </p>
                            <h2 className="font-serif text-5xl tracking-tight md:text-7xl">
                                Things I've
                                <br />
                                <span className="italic text-blue-600">created.</span>
                            </h2>
                        </div>

                        <p className="max-w-xs text-sm leading-7 text-[#77766f]">
                            A selection of projects that reflect my skills,
                            creativity and approach to problem-solving.
                        </p>
                    </div>

                    {projects.length > 0 ? (
                        <div className="grid gap-8 md:grid-cols-2">
                            {projects.map((project, index) => {
                                const screenshot = getFileUrl(project.screenshot);

                                return (
                                    <article
                                        key={project._id || index}
                                        className="group min-w-0 overflow-hidden border border-[#deddd6] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-900/5 md:p-7"
                                    >
                                        {/* Project Image */}
                                        <div className="relative mb-7 aspect-[4/3] overflow-hidden border border-[#e5e4de] bg-[#eeede7]">
                                            {screenshot ? (
                                                <img
                                                    src={screenshot}
                                                    alt={`${project.title} screenshot`}
                                                    loading="lazy"
                                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="flex h-full items-center justify-center">
                                                    <span className="font-serif text-6xl text-[#20201e]/20">
                                                        {String(index + 1).padStart(2, "0")}
                                                    </span>
                                                </div>
                                            )}

                                            <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/5" />

                                            <span className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xl text-white transition-transform duration-300 group-hover:rotate-45">
                                                ↗
                                            </span>
                                        </div>

                                        {/* Project Information */}
                                        <div className="mb-4 flex items-center justify-between gap-3">
                                            <span className="font-mono text-xs font-medium text-blue-600">
                                                PROJECT / {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <span className="text-[10px] uppercase tracking-[0.15em] text-[#898880]">
                                                Selected Work
                                            </span>
                                        </div>

                                        <h3 className="mb-4 break-words font-serif text-3xl tracking-tight text-[#20201e] transition-colors group-hover:text-blue-600 md:text-4xl">
                                            {project.title}
                                        </h3>

                                        {project.description && (
                                            <p className="max-w-xl whitespace-pre-line break-words text-sm leading-7 text-[#77766f]">
                                                {project.description}
                                            </p>
                                        )}

                                        {/* Technology Tags */}
                                        {project.techStack?.length > 0 && (
                                            <div className="mt-6 flex flex-wrap gap-2">
                                                {project.techStack.map((tech, techIndex) => (
                                                    <span
                                                        key={techIndex}
                                                        className="border border-[#deddd6] bg-[#f7f6f2] px-3 py-2 text-[10px] uppercase tracking-wider text-[#66655f] transition-colors group-hover:border-blue-200"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        )}

                                        {/* Project Links */}
                                        {(project.repoLink || project.liveLink) && (
                                            <div className="mt-7 flex flex-wrap gap-6 border-t border-[#e5e4de] pt-5">
                                                {project.repoLink && (
                                                    <a
                                                        href={project.repoLink}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="text-xs font-semibold uppercase tracking-wider text-[#20201e] transition-colors hover:text-blue-600"
                                                    >
                                                        Source Code ↗
                                                    </a>
                                                )}

                                                {project.liveLink && (
                                                    <a
                                                        href={project.liveLink}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="text-xs font-semibold uppercase tracking-wider text-[#20201e] transition-colors hover:text-blue-600"
                                                    >
                                                        Live Preview ↗
                                                    </a>
                                                )}
                                            </div>
                                        )}
                                    </article>
                                );
                            })}
                        </div>
                    ) : (
                        <p className="border border-[#deddd6] bg-white p-8 text-sm text-[#77766f]">
                            Projects will appear here once added to the portfolio.
                        </p>
                    )}
                </div>
            </section>


            {/* RESUME */}
            {resumeUrl && (
                <section className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28 lg:px-20">
                    <div className="relative overflow-hidden bg-[#e9e8e1] px-8 py-16 md:px-16 md:py-20">
                        <span className="pointer-events-none absolute -right-5 -top-16 font-serif text-[15rem] leading-none text-black/[0.035]">
                            CV
                        </span>

                        <div className="relative z-10 flex flex-col justify-between gap-10 md:flex-row md:items-center">
                            <div>
                                <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-600">
                                    More About My Journey
                                </p>
                                <h2 className="font-serif text-4xl tracking-tight md:text-6xl">
                                    Want the full story?
                                </h2>
                                <p className="mt-4 max-w-md text-sm leading-7 text-[#77766f]">
                                    Explore my resume to learn more about my experience,
                                    background and professional journey.
                                </p>
                            </div>

                            <a
                                href={resumeUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex shrink-0 items-center justify-center gap-5 bg-blue-600 px-8 py-5 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:bg-blue-700">
                                View Resume <span className="text-lg">↗</span>
                            </a>
                        </div>
                    </div>
                </section>
            )}

            {/* CONTACT */}
            <section id="contact" className="border-t border-black/10 bg-[#eeede7]">
                <div className="mx-auto grid max-w-[1440px] gap-16 px-6 py-24 md:px-12 md:py-32 lg:grid-cols-[0.9fr_1.1fr] lg:px-20">

                    <div>
                        <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-600">
                            04 / Get In Touch
                        </p>

                        <h2 className="font-serif text-6xl leading-[1.05] tracking-tight md:text-8xl">
                            Have an
                            <br />
                            idea<span className="italic text-blue-600">?</span>
                            <br />
                            Let's talk<span className="text-blue-600">.</span>
                        </h2>

                        <p className="mt-8 max-w-sm text-sm leading-7 text-[#77766f]">
                            Have a project in mind, a question or an opportunity?
                            Send me a message. I'd love to hear from you.
                        </p>

                        {socialLinks.length > 0 && (
                            <div className="mt-12 border-t border-black/15 pt-7">
                                <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#898880]">
                                    Find me online
                                </p>

                                <div className="flex flex-wrap gap-x-6 gap-y-3">
                                    {socialLinks.map(([platform, url]) => (
                                        <a
                                            key={platform}
                                            href={url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-xs font-semibold uppercase tracking-wider transition-colors hover:text-blue-600"
                                        >
                                            {platform} ↗
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="self-center border border-black/10 bg-[#f7f6f2] p-5 sm:p-9 md:p-12">
                        <div className="mb-8 flex items-center justify-between">
                            <h3 className="font-serif text-2xl">Send a message</h3>
                            <span className="text-xl text-blue-600">✳</span>
                        </div>

                        <ContactForm username={user.username} variant="light" />
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="border-t border-black/10 bg-[#f7f6f2] px-6 py-9 text-[#20201e] md:px-12 lg:px-20">
                <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 sm:flex-row sm:items-center">

                    <a href="#home" className="font-serif text-2xl">
                        {displayName}
                        <span className="text-blue-600">.</span>
                    </a>

                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#898880]">
                        © {new Date().getFullYear()} {displayName}. All rights reserved.
                    </p>

                    <a
                        href="#home"
                        className="text-xs font-semibold uppercase tracking-wider transition-colors hover:text-blue-600"
                    >
                        Back to Top ↑
                    </a>
                </div>
            </footer>
        </main>
    );
}

export default MinimalistTemplate;
