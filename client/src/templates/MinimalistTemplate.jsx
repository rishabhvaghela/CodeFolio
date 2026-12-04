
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

function MinimalistTemplate({ portfolio }) {
    const {
        user,
        profile,
        projects = [],
        skills = []
    } = portfolio;

    const displayName = profile?.fullName || user.name;

    const profileImage = getFileUrl(profile?.profileImage);
    const resumeUrl = getFileUrl(profile?.resumeUrl);

    return (
        <div className="min-h-screen w-full overflow-x-hidden bg-white text-gray-900">
            {/* Header */}
            <header className="w-full border-b px-4 py-4 sm:px-6 sm:py-5 md:px-8">
                <div className="mx-auto max-w-6xl">
                    <h1 className="text-lg sm:text-xl font-bold break-words">
                        {displayName}
                    </h1>
                </div>
            </header>

            <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 md:px-8 md:py-16">
                {/* Hero Section */}
                <section className="w-full min-w-0">
                    <div className="flex flex-col-reverse items-start gap-6 sm:gap-8 sm:flex-row sm:items-center sm:justify-between">
                        <div className="w-full min-w-0">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight break-words">
                                Hi, I'm {displayName}
                            </h2>

                            {profile?.professionalTitle && (
                                <p className="mt-3 text-lg sm:text-xl font-medium text-blue-700 break-words">
                                    {profile.professionalTitle}
                                </p>
                            )}

                            {profile?.bio && (
                                <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed whitespace-pre-line break-words">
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
                                className="h-28 w-28 sm:h-36 sm:w-36 md:h-40 md:w-40 shrink-0 rounded-full object-cover"
                                onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                }}
                            />
                        )}
                    </div>

                    {/* Social Links */}
                    <div className="mt-6 flex flex-wrap gap-x-4 gap-y-3">
                        {Object.entries(profile?.socialLinks || {}).map(
                            ([platform, url]) =>
                                url && (
                                    <a
                                        key={platform}
                                        href={url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="max-w-full break-all text-sm sm:text-base text-blue-600 underline hover:text-blue-800"
                                    >
                                        {platform}
                                    </a>
                                )
                        )}
                    </div>
                </section>

                {/* Skills Section */}
                <section className="mt-12 sm:mt-16 w-full min-w-0">
                    <h2 className="text-xl sm:text-2xl font-bold">
                        Skills
                    </h2>

                    {skills.map((group) => (
                        <div key={group._id} className="mt-5 min-w-0">
                            <h3 className="font-semibold break-words">
                                {group.category}
                            </h3>

                            <div className="mt-2 flex flex-wrap gap-2">
                                {group.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="max-w-full bg-gray-100 px-3 py-2 text-sm break-words"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </section>

                {/* Projects Section */}
                <section className="mt-12 sm:mt-16 w-full min-w-0">
                    <h2 className="text-xl sm:text-2xl font-bold">
                        Projects
                    </h2>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                        {projects.map((project) => (
                            <div
                                key={project._id}
                                className="min-w-0 border border-gray-200 p-4 sm:p-5"
                            >
                                <h3 className="text-lg sm:text-xl font-semibold break-words">
                                    {project.title}
                                </h3>

                                <p className="mt-2 text-sm sm:text-base text-gray-600 leading-relaxed whitespace-pre-line break-words">
                                    {project.description}
                                </p>

                                <div className="mt-3 flex flex-wrap gap-2">
                                    {(project.techStack || []).map((tech) => (
                                        <span
                                            key={tech}
                                            className="max-w-full text-sm text-gray-500 break-words"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                                    {project.repoLink && (
                                        <a
                                            href={project.repoLink}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-sm sm:text-base text-blue-600 underline hover:text-blue-800"
                                        >
                                            Source Code
                                        </a>
                                    )}

                                    {project.liveLink && (
                                        <a
                                            href={project.liveLink}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-sm sm:text-base text-blue-600 underline hover:text-blue-800"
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
                    <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-8 sm:mt-10 inline-flex min-h-11 max-w-full items-center justify-center bg-gray-900 px-5 py-3 text-sm sm:text-base text-white text-center hover:bg-gray-700 transition-colors"
                    >
                        View Resume
                    </a>
                )}

                {/* Contact Section */}
                <section className="mt-14 sm:mt-20 w-full min-w-0">
                    <h2 className="text-xl sm:text-2xl font-bold">
                        Contact Me
                    </h2>

                    <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
                        Have a project or opportunity? Send me a message.
                    </p>

                    <div className="mt-5 w-full min-w-0">
                        <ContactForm username={user.username} />
                    </div>
                </section>
            </main>
        </div>
    );
}

export default MinimalistTemplate;
