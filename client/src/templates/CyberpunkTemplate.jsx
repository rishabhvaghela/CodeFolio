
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
        <div className="min-h-screen bg-[#080812] text-white">
            {/* Header */}
            <header className="border-b border-purple-500/30 px-8 py-6">
                <h1 className="text-2xl font-bold text-cyan-400">
                    {displayName}
                    <span className="text-purple-500">.dev</span>
                </h1>
            </header>

            <main className="mx-auto max-w-5xl px-6 py-16">

                {/* Hero Section */}
                <section>
                    <p className="font-mono text-sm text-green-400">
                        &lt; HELLO WORLD /&gt;
                    </p>

                    <div className="mt-5 flex flex-col-reverse items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-4xl font-extrabold md:text-6xl">
                                I'm{" "}
                                <span className="text-cyan-400">
                                    {displayName}
                                </span>
                            </h2>

                            {profile?.professionalTitle && (
                                <p className="mt-4 text-xl font-semibold text-green-400">
                                    {profile.professionalTitle}
                                </p>
                            )}

                            <p className="mt-6 max-w-2xl text-lg text-gray-400">
                                {profile?.bio}
                            </p>

                            {profile?.location && (
                                <p className="mt-3 text-sm text-gray-500">
                                    {profile.location}
                                </p>
                            )}
                        </div>

                        {profileImage && (
                            <img
                                src={profileImage}
                                alt={displayName}
                                className="h-36 w-36 shrink-0 rounded-full border-2 border-cyan-400 object-cover"
                                onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                }}
                            />
                        )}
                    </div>

                    {/* Social Links */}
                    <div className="mt-8 flex flex-wrap gap-4">
                        {Object.entries(profile?.socialLinks || {}).map(
                            ([platform, url]) =>
                                url && (
                                    <a
                                        key={platform}
                                        href={url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="border border-cyan-500/40 px-4 py-2 text-cyan-400 transition hover:bg-cyan-500 hover:text-black"
                                    >
                                        {platform}
                                    </a>
                                )
                        )}
                    </div>
                </section>

                {/* Skills Section */}
                <section className="mt-20">
                    <h2 className="text-3xl font-bold text-purple-400">
                        / TECH_STACK
                    </h2>

                    {skills.map((group) => (
                        <div key={group._id} className="mt-8">
                            <h3 className="mb-4 font-mono text-green-400">
                                {group.category}
                            </h3>

                            <div className="flex flex-wrap gap-3">
                                {group.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="border border-purple-500/40 bg-purple-500/10 px-4 py-2 text-sm text-gray-200"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </section>

                {/* Projects Section */}
                <section className="mt-20">
                    <h2 className="text-3xl font-bold text-cyan-400">
                        / PROJECTS
                    </h2>

                    <div className="mt-8 grid gap-6 md:grid-cols-2">
                        {projects.map((project) => (
                            <div
                                key={project._id}
                                className="border border-cyan-500/30 bg-[#10101f] p-6 transition hover:border-purple-500"
                            >
                                <h3 className="text-xl font-bold text-white">
                                    {project.title}
                                </h3>

                                <p className="mt-3 text-gray-400">
                                    {project.description}
                                </p>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    {(project.techStack || []).map((tech) => (
                                        <span
                                            key={tech}
                                            className="text-sm text-green-400"
                                        >
                                            #{tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-5 flex gap-4">
                                    {project.repoLink && (
                                        <a
                                            href={project.repoLink}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-cyan-400 underline"
                                        >
                                            Source Code
                                        </a>
                                    )}

                                    {project.liveLink && (
                                        <a
                                            href={project.liveLink}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-purple-400 underline"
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
                    <section className="mt-16">
                        <a
                            href={resumeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-block border border-green-400 px-6 py-3 font-mono text-green-400 transition hover:bg-green-400 hover:text-black"
                        >
                            [ DOWNLOAD RESUME ]
                        </a>
                    </section>
                )}

                {/* Contact */}
                <section className="mt-20">
                    <h2 className="text-3xl font-bold text-purple-400">
                        / CONTACT_ME
                    </h2>

                    <p className="mt-3 text-gray-400">
                        Have an opportunity? Let's connect.
                    </p>

                    <ContactForm username={user.username} />
                </section>
            </main>

            <footer className="mt-20 border-t border-purple-500/30 px-6 py-8 text-center text-sm text-gray-500">
                Built with CodeFolio
            </footer>
        </div>
    );
}

export default CyberpunkTemplate;
