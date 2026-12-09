
import { API_ORIGIN } from "../config/api";
import { useEffect, useState } from "react";
import {
    Plus,
    Pencil,
    Trash2,
    GitBranch,
    ExternalLink,
    X,
    Save,
    ImagePlus,
} from "lucide-react";

import Sidebar from "../components/Sidebar.jsx";
import Header from "../components/Header.jsx";
import { useTheme } from "../context/ThemeContext";

const API_URL = `${API_ORIGIN}/api/projects`;

const emptyForm = {
    title: "",
    description: "",
    techStack: [],
    repoLink: "",
    liveLink: "",
    screenshot: "",
};

function Projects() {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const colors = {
        page: isDark ? "bg-[#080808]" : "bg-gray-50",
        text: isDark ? "text-white" : "text-gray-900",
        muted: isDark ? "text-gray-500" : "text-gray-600",
        label: isDark ? "text-gray-400" : "text-gray-700",
        card: isDark
            ? "border-white/10 bg-[#111111]"
            : "border-gray-200 bg-white",
        input: isDark
            ? "bg-[#080808] border-white/10 text-white placeholder:text-gray-600 focus:border-white"
            : "bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-gray-900",
        primaryButton: isDark
            ? "bg-white text-black hover:bg-gray-200"
            : "bg-gray-900 text-white hover:bg-gray-700",
        iconButton: isDark
            ? "text-gray-400 hover:text-white"
            : "text-gray-500 hover:text-gray-900",
        technology: isDark
            ? "text-blue-300 border-blue-500/20"
            : "text-blue-700 border-blue-600/30",
        link: isDark
            ? "text-gray-300 hover:text-white"
            : "text-gray-600 hover:text-gray-900",
        tag: isDark
            ? "border-white/20 text-white"
            : "border-gray-300 text-gray-800",
    };

    const [projects, setProjects] = useState([]);
    const [formData, setFormData] = useState(emptyForm);
    const [techInput, setTechInput] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [showForm, setShowForm] = useState(false);

    const [screenshotFile, setScreenshotFile] = useState(null);
    const [screenshotPreview, setScreenshotPreview] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const getToken = () =>
        localStorage.getItem("codefolio_token");

    // FETCH PROJECTS
    const fetchProjects = async () => {
        try {
            const response = await fetch(API_URL, {
                headers: {
                    Authorization: `Bearer ${getToken()}`,
                },
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch projects");
            }

            setProjects(data.projects || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    // HANDLE INPUT
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // HANDLE SCREENSHOT SELECTION
    const handleScreenshotChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            setError("Only JPG, PNG and WebP images are allowed.");
            e.target.value = "";
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setError("Screenshot size must be less than 2 MB.");
            e.target.value = "";
            return;
        }

        setScreenshotFile(file);
        setScreenshotPreview(URL.createObjectURL(file));
        setError("");
    };

    // ADD TECHNOLOGY
    const addTechnology = () => {
        const tech = techInput.trim();

        if (!tech) return;

        const exists = formData.techStack.some(
            (item) => item.toLowerCase() === tech.toLowerCase()
        );

        if (exists) {
            setError("Technology already added.");
            return;
        }

        setFormData((prev) => ({
            ...prev,
            techStack: [...prev.techStack, tech],
        }));

        setTechInput("");
        setError("");
    };

    // REMOVE TECHNOLOGY
    const removeTechnology = (technology) => {
        setFormData((prev) => ({
            ...prev,
            techStack: prev.techStack.filter(
                (item) => item !== technology
            ),
        }));
    };

    // OPEN ADD FORM
    const openAddForm = () => {
        setEditingId(null);
        setFormData(emptyForm);
        setTechInput("");
        setScreenshotFile(null);
        setScreenshotPreview("");
        setMessage("");
        setError("");
        setShowForm(true);
    };

    // OPEN EDIT FORM
    const openEditForm = (project) => {
        setEditingId(project._id);

        setFormData({
            title: project.title || "",
            description: project.description || "",
            techStack: project.techStack || [],
            repoLink: project.repoLink || "",
            liveLink: project.liveLink || "",
            screenshot: project.screenshot || "",
        });

        setScreenshotFile(null);
        setScreenshotPreview(project.screenshot || "");

        setTechInput("");
        setMessage("");
        setError("");
        setShowForm(true);

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // SAVE PROJECT AND UPLOAD SCREENSHOT
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setError("");
        setMessage("");

        try {
            const token = getToken();

            const response = await fetch(
                editingId ? `${API_URL}/${editingId}` : API_URL,
                {
                    method: editingId ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(formData),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to save project");
            }

            const projectId = editingId || data.project?._id;

            if (!projectId) {
                throw new Error("Project saved, but project ID was not returned.");
            }

            // Upload screenshot separately.
            if (screenshotFile) {
                const uploadData = new FormData();

                uploadData.append("screenshot", screenshotFile);

                const uploadResponse = await fetch(
                    `${API_URL}/${projectId}/upload-screenshot`,
                    {
                        method: "POST",
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                        body: uploadData,
                    }
                );

                const uploadResult = await uploadResponse.json();

                if (!uploadResponse.ok) {
                    throw new Error(
                        uploadResult.message || "Screenshot upload failed."
                    );
                }
            }

            setMessage(
                screenshotFile
                    ? "Project and screenshot saved successfully!"
                    : data.message
            );

            setShowForm(false);
            setFormData(emptyForm);
            setEditingId(null);
            setScreenshotFile(null);
            setScreenshotPreview("");

            await fetchProjects();

        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    // DELETE PROJECT
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this project?"
        );

        if (!confirmed) return;

        try {
            setError("");
            setMessage("");

            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${getToken()}`,
                },
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to delete project");
            }

            setMessage(data.message);
            await fetchProjects();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className={`min-h-screen w-full min-w-0 flex flex-col md:flex-row transition-colors ${colors.page}`}>
            <Sidebar />

            <main className="flex-1 min-w-0 w-full">
                <Header />

                <div className="w-full max-w-7xl mx-auto p-4 sm:p-5 md:p-6 lg:p-8">

                    {/* PAGE HEADER */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 sm:mb-8">
                        <div className="min-w-0">
                            <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>
                                My Projects
                            </h1>

                            <p className={`${colors.muted} mt-2 text-sm sm:text-base`}>
                                Manage your developer projects.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={openAddForm}
                            className={`w-full sm:w-auto px-5 py-3 flex items-center justify-center gap-2 font-semibold shrink-0 ${colors.primaryButton}`}
                        >
                            <Plus size={18} />
                            Add Project
                        </button>
                    </div>

                    {/* MESSAGES */}
                    {message && (
                        <p className="text-green-500 mb-5 text-sm sm:text-base break-words">
                            {message}
                        </p>
                    )}

                    {error && (
                        <p className="text-red-500 mb-5 text-sm sm:text-base break-words">
                            {error}
                        </p>
                    )}

                    {/* PROJECT FORM */}
                    {showForm && (
                        <section className={`border p-4 sm:p-5 md:p-6 mb-6 sm:mb-8 min-w-0 ${colors.card}`}>

                            <div className="flex justify-between items-center gap-3 mb-6">
                                <h2 className={`text-lg sm:text-xl font-semibold ${colors.text}`}>
                                    {editingId ? "Edit Project" : "Add New Project"}
                                </h2>

                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    className={`${colors.iconButton} shrink-0`}
                                    aria-label="Close project form"
                                >
                                    <X size={22} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5 min-w-0">

                                <div className="min-w-0">
                                    <label className={`block text-sm mb-2 ${colors.label}`}>
                                        Project Title *
                                    </label>

                                    <input
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter project title"
                                        className={`w-full min-w-0 border p-3 outline-none ${colors.input}`}
                                    />
                                </div>

                                <div className="min-w-0">
                                    <label className={`block text-sm mb-2 ${colors.label}`}>
                                        Description *
                                    </label>

                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        required
                                        rows="4"
                                        placeholder="Describe your project..."
                                        className={`w-full min-w-0 border p-3 outline-none resize-y ${colors.input}`}
                                    />
                                </div>

                                <div className="min-w-0">
                                    <label className={`block text-sm mb-2 ${colors.label}`}>
                                        Technologies Used
                                    </label>

                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <input
                                            value={techInput}
                                            onChange={(e) => setTechInput(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter") {
                                                    e.preventDefault();
                                                    addTechnology();
                                                }
                                            }}
                                            placeholder="React, Node.js, MongoDB..."
                                            className={`w-full flex-1 min-w-0 border p-3 outline-none ${colors.input}`}
                                        />

                                        <button
                                            type="button"
                                            onClick={addTechnology}
                                            className={`w-full sm:w-auto px-5 py-3 font-semibold shrink-0 ${colors.primaryButton}`}
                                        >
                                            Add
                                        </button>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mt-4">
                                        {formData.techStack.map((tech) => (
                                            <button
                                                key={tech}
                                                type="button"
                                                onClick={() => removeTechnology(tech)}
                                                className={`max-w-full break-words border px-3 py-2 text-sm hover:border-red-500 ${colors.tag}`}
                                                title="Remove technology"
                                            >
                                                {tech} ×
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="min-w-0">
                                    <label className={`block text-sm mb-2 ${colors.label}`}>
                                        GitHub Repository URL
                                    </label>

                                    <input
                                        type="url"
                                        name="repoLink"
                                        value={formData.repoLink}
                                        onChange={handleChange}
                                        placeholder="https://github.com/username/project"
                                        className={`w-full min-w-0 border p-3 outline-none ${colors.input}`}
                                    />
                                </div>

                                <div className="min-w-0">
                                    <label className={`block text-sm mb-2 ${colors.label}`}>
                                        Live Demo URL
                                    </label>

                                    <input
                                        type="url"
                                        name="liveLink"
                                        value={formData.liveLink}
                                        onChange={handleChange}
                                        placeholder="https://yourproject.com"
                                        className={`w-full min-w-0 border p-3 outline-none ${colors.input}`}
                                    />
                                </div>

                                {/* PROJECT SCREENSHOT UPLOAD */}
                                <div className="min-w-0">
                                    <label className={`block text-sm mb-2 ${colors.label}`}>
                                        Project Screenshot
                                    </label>

                                    <label className={`flex flex-col items-center justify-center gap-3 border border-dashed p-6 cursor-pointer transition-colors ${isDark
                                        ? "border-white/20 hover:border-white/50"
                                        : "border-gray-300 hover:border-gray-600"
                                        }`}>
                                        <ImagePlus
                                            size={30}
                                            className={colors.muted}
                                        />

                                        <span className={`text-sm text-center ${colors.label}`}>
                                            Click to select a project screenshot
                                        </span>

                                        <span className={`text-xs ${colors.muted}`}>
                                            JPG, PNG or WebP · Maximum 2 MB
                                        </span>

                                        <input
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp"
                                            onChange={handleScreenshotChange}
                                            className="hidden"
                                        />
                                    </label>

                                    {screenshotPreview && (
                                        <div className="mt-4">
                                            <p className={`text-sm mb-2 ${colors.label}`}>
                                                Screenshot Preview
                                            </p>

                                            <img
                                                src={screenshotPreview}
                                                alt="Project screenshot preview"
                                                className="w-full max-h-64 object-contain border border-white/10"
                                            />

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setScreenshotFile(null);
                                                    setScreenshotPreview("");
                                                    setFormData((prev) => ({
                                                        ...prev,
                                                        screenshot: "",
                                                    }));
                                                }}
                                                className="text-red-500 text-sm mt-3 hover:text-red-400"
                                            >
                                                Remove Screenshot
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className={`w-full sm:w-auto px-6 py-3 flex justify-center items-center gap-2 font-semibold disabled:opacity-50 ${colors.primaryButton}`}
                                >
                                    <Save size={18} />
                                    {saving
                                        ? "Saving..."
                                        : editingId
                                            ? "Update Project"
                                            : "Save Project"}
                                </button>

                            </form>
                        </section>
                    )}

                    {/* PROJECT LIST */}
                    {loading ? (
                        <p className={colors.label}>Loading projects...</p>
                    ) : projects.length === 0 ? (
                        <div className={`border p-6 sm:p-10 md:p-12 text-center ${colors.card}`}>
                            <FolderKanbanFallback isDark={isDark} />

                            <h2 className={`text-lg sm:text-xl font-semibold mt-4 ${colors.text}`}>
                                No Projects Yet
                            </h2>

                            <p className={`${colors.muted} mt-2 text-sm sm:text-base`}>
                                Add your first project to showcase your work.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
                            {projects.map((project) => (
                                <article
                                    key={project._id}
                                    className={`min-w-0 border overflow-hidden ${colors.card}`}
                                >
                                    {project.screenshot && (
                                        <img
                                            src={project.screenshot}
                                            alt={project.title}
                                            loading="lazy"
                                            className="w-full h-40 sm:h-48 object-cover"
                                        />
                                    )}

                                    <div className="p-4 sm:p-5 md:p-6 min-w-0">
                                        <div className="flex justify-between items-start gap-3">
                                            <h2 className={`text-lg sm:text-xl font-semibold min-w-0 break-words ${colors.text}`}>
                                                {project.title}
                                            </h2>

                                            <div className="flex gap-3 shrink-0">
                                                <button
                                                    type="button"
                                                    onClick={() => openEditForm(project)}
                                                    className={colors.iconButton}
                                                    title="Edit project"
                                                    aria-label="Edit project"
                                                >
                                                    <Pencil size={18} />
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(project._id)}
                                                    className="text-gray-400 hover:text-red-500"
                                                    title="Delete project"
                                                    aria-label="Delete project"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </div>

                                        <p className={`${colors.label} text-sm mt-3 leading-6 break-words`}>
                                            {project.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2 mt-5">
                                            {(project.techStack || []).map((tech) => (
                                                <span
                                                    key={tech}
                                                    className={`max-w-full break-words text-xs border px-3 py-1 ${colors.technology}`}
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex flex-wrap gap-4 sm:gap-5 mt-6">
                                            {project.repoLink && (
                                                <a
                                                    href={project.repoLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={`${colors.link} flex items-center gap-2 text-sm`}
                                                >
                                                    <GitBranch size={16} />
                                                    GitHub
                                                </a>
                                            )}

                                            {project.liveLink && (
                                                <a
                                                    href={project.liveLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={`${colors.link} flex items-center gap-2 text-sm`}
                                                >
                                                    <ExternalLink size={16} />
                                                    Live Demo
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}

                </div>
            </main>
        </div>
    );
}

function FolderKanbanFallback({ isDark }) {
    return (
        <div className={`${isDark ? "text-gray-500" : "text-gray-400"} text-4xl`}>
            <Plus size={36} className="mx-auto" />
        </div>
    );
}

export default Projects;
