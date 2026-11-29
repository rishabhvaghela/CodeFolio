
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
        <div className="min-h-screen bg-white text-gray-900">
            <header className="border-b px-8 py-5">
                <h1 className="text-xl font-bold">{displayName}</h1>
            </header>

            <main className="mx-auto max-w-4xl px-6 py-16">
                <section>
                    <div className="flex flex-col-reverse items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-4xl font-bold">
                                Hi, I'm {displayName}
                            </h2>

                            {profile?.professionalTitle && (
                                <p className="mt-3 text-xl font-medium text-blue-700">
                                    {profile.professionalTitle}
                                </p>
                            )}

                            <p className="mt-4 text-lg text-gray-600">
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
                                className="h-36 w-36 shrink-0 rounded-full object-cover"
                                onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                }}
                            />
                        )}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-4">
                        {Object.entries(profile?.socialLinks || {}).map(
                            ([platform, url]) =>
                                url && (
                                    <a
                                        key={platform}
                                        href={url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-blue-600 underline"
                                    >
                                        {platform}
                                    </a>
                                )
                        )}
                    </div>
                </section>

                <section className="mt-16">
                    <h2 className="text-2xl font-bold">Skills</h2>

                    {skills.map((group) => (
                        <div key={group._id} className="mt-5">
                            <h3 className="font-semibold">
                                {group.category}
                            </h3>

                            <div className="mt-2 flex flex-wrap gap-2">
                                {group.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="bg-gray-100 px-3 py-2 text-sm"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </section>

                <section className="mt-16">
                    <h2 className="text-2xl font-bold">Projects</h2>

                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                        {projects.map((project) => (
                            <div key={project._id} className="border p-5">
                                <h3 className="text-xl font-semibold">
                                    {project.title}
                                </h3>

                                <p className="mt-2 text-gray-600">
                                    {project.description}
                                </p>

                                <div className="mt-3 flex flex-wrap gap-2">
                                    {(project.techStack || []).map((tech) => (
                                        <span
                                            key={tech}
                                            className="text-sm text-gray-500"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-4 flex flex-wrap gap-4">
                                    {project.repoLink && (
                                        <a
                                            href={project.repoLink}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-blue-600 underline"
                                        >
                                            Source Code
                                        </a>
                                    )}

                                    {project.liveLink && (
                                        <a
                                            href={project.liveLink}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-blue-600 underline"
                                        >
                                            Live Demo
                                        </a>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {resumeUrl && (
                    <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-10 inline-block bg-gray-900 px-5 py-3 text-white"
                    >
                        View Resume
                    </a>
                )}

                <section className="mt-20">
                    <h2 className="text-2xl font-bold">Contact Me</h2>

                    <p className="mt-3 text-gray-600">
                        Have a project or opportunity? Send me a message.
                    </p>

                    <ContactForm username={user.username} />
                </section>
            </main>
        </div>
    );
}

export default MinimalistTemplate;
