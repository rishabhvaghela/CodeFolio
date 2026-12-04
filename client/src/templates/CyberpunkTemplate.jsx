
import ContactForm from "../components/ContactForm";
import { API_ORIGIN } from "../config/api";

const getFileUrl = (value) => {
    if (!value) return "";

    if (/^https?:\/\//i.test(value)) {
        return value;
    }

    return `${API_ORIGIN.replace(/\/+$/, "")}${
        value.startsWith("/") ? "" : "/"
    }${value}`;
};

function CyberpunkTemplate({ portfolio }) {
    const { user, profile, projects = [], skills = [] } = portfolio;

    const displayName = profile?.fullName || user.name;
    const profileImage = getFileUrl(profile?.profileImage);
    const resumeUrl = getFileUrl(profile?.resumeUrl);

    return (
        <div className="min-h-screen w-full overflow-x-hidden bg-[#080812] text-white">
            {/* Header */}
            <header className="w-full border-b border-purple-500/30 px-4 py-4 sm:px-6 sm:py-5 md:px-8 md:py-6">
                <div className="mx-auto max-w-6xl">
                    <h1 className="text-xl sm:text-2xl font-bold break-words">
                        <span className="text-cyan-400">
                            {displayName}
                        </span>
                        <span className="text-purple-500">.dev</span>
                    </h1>
                </div>
            </header>

            <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 md:px-8 md:py-16">

                {/* Hero Section */}
                <section className="w-full min-w-0">
                    <p className="font-mono text-xs sm:text-sm text-green-400">
                        &lt; HELLO WORLD /&gt;
                    </p>

                    <div className="mt-5 flex flex-col-reverse items-start gap-6 sm:gap-8 sm:flex-row sm:items-center sm:justify-between">
                        <div className="w-full min-w-0">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight break-words">
                                I'm{" "}
                                <span className="text-cyan-400">
                                    {displayName}
                                </span>
                            </h2>

                            {profile?.professionalTitle && (
                                <p className="mt-4 text-lg sm:text-xl font-semibold text-green-400 break-words">
                                    {profile.professionalTitle}
                                </p>
                            )}

                            {profile?.bio && (
                                <p className="mt-5 sm:mt-6 max-w-2xl text-base sm:text-lg text-gray-400 leading-relaxed whitespace-pre-line break-words">
                                    {profile.bio}
                                </p>
                            )}

                            {profile?.location && (
                                <p className="mt-3 text-sm text-gray-500 break-words">
                                    {profile.location}
                                </p>
                            )}
                        </div>

                        {profileImage && (
                            <img
                                src={profileImage}
                                alt={displayName}
                                loading="lazy"
                                className="h-28 w-28 sm:h-36 sm:w-36 md:h-40 md:w-40 shrink-0 rounded-full border-2 border-cyan-400 object-cover"
                                onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                }}
                            />
                        )}
                    </div>

                    {/* Social Links */}
                    <div className="mt-6 sm:mt-8 flex flex-wrap gap-3 sm:gap-4">
                        {Object.entries(profile?.socialLinks || {}).map(
                            ([platform, url]) =>
                                url && (
                                    <a
                                        key={platform}
                                        href={url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="max-w-full border border-cyan-500/40 px-3 py-2 sm:px-4 text-sm sm:text-base text-cyan-400 break-all transition hover:bg-cyan-500 hover:text-black"
                                    >
                                        {platform}
                                    </a>
                                )
                        )}
                    </div>
                </section>

                {/* Skills Section */}
                <section className="mt-12 sm:mt-16 md:mt-20 w-full min-w-0">
                    <h2 className="text-2xl sm:text-3xl font-bold text-purple-400 break-words">
                        / TECH_STACK
                    </h2>

                    {skills.map((group) => (
                        <div key={group._id} className="mt-6 sm:mt-8 min-w-0">
                            <h3 className="mb-4 font-mono text-sm sm:text-base text-green-400 break-words">
                                {group.category}
                            </h3>

                            <div className="flex flex-wrap gap-2 sm:gap-3">
                                {group.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="max-w-full border border-purple-500/40 bg-purple-500/10 px-3 py-2 sm:px-4 text-sm text-gray-200 break-words"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </section>

                {/* Projects Section */}
                <section className="mt-12 sm:mt-16 md:mt-20 w-full min-w-0">
                    <h2 className="text-2xl sm:text-3xl font-bold text-cyan-400">
                        / PROJECTS
                    </h2>

                    <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
                        {projects.map((project) => (
                            <div
                                key={project._id}
                                className="min-w-0 border border-cyan-500/30 bg-[#10101f] p-4 sm:p-6 transition hover:border-purple-500"
                            >
                                <h3 className="text-lg sm:text-xl font-bold text-white break-words">
                                    {project.title}
                                </h3>

                                <p className="mt-3 text-sm sm:text-base text-gray-400 leading-relaxed whitespace-pre-line break-words">
                                    {project.description}
                                </p>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    {(project.techStack || []).map((tech) => (
                                        <span
                                            key={tech}
                                            className="max-w-full text-sm text-green-400 break-words"
                                        >
                                            #{tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-3">
                                    {project.repoLink && (
                                        <a
                                            href={project.repoLink}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-sm sm:text-base text-cyan-400 underline hover:text-cyan-300"
                                        >
                                            Source Code
                                        </a>
                                    )}

                                    {project.liveLink && (
                                        <a
                                            href={project.liveLink}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-sm sm:text-base text-purple-400 underline hover:text-purple-300"
                                        >
                                            Live Demo
                                        </a>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Resume */}
                {resumeUrl && (
                    <section className="mt-12 sm:mt-16">
                        <a
                            href={resumeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-11 max-w-full items-center justify-center border border-green-400 px-4 sm:px-6 py-3 text-center font-mono text-sm sm:text-base text-green-400 break-words transition hover:bg-green-400 hover:text-black"
                        >
                            [ DOWNLOAD RESUME ]
                        </a>
                    </section>
                )}

                {/* Contact */}
                <section className="mt-14 sm:mt-16 md:mt-20 w-full min-w-0">
                    <h2 className="text-2xl sm:text-3xl font-bold text-purple-400 break-words">
                        / CONTACT_ME
                    </h2>

                    <p className="mt-3 text-sm sm:text-base text-gray-400 leading-relaxed">
                        Have an opportunity? Let's connect.
                    </p>

                    <div className="mt-5 w-full min-w-0">
                        <ContactForm username={user.username} />
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="mt-14 sm:mt-20 w-full border-t border-purple-500/30 px-4 sm:px-6 py-6 sm:py-8 text-center text-xs sm:text-sm text-gray-500">
                Built with CodeFolio
            </footer>
        </div>
    );
}

export default CyberpunkTemplate;
