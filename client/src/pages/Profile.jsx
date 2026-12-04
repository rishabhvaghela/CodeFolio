
import { API_ORIGIN } from "../config/api";
import { useEffect, useState } from "react";
import { Save } from "lucide-react";

import Sidebar from "../components/Sidebar.jsx";
import Header from "../components/Header.jsx";
import { useTheme } from "../context/ThemeContext";

function Profile() {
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
        skill: isDark
            ? "border-white/20 text-white"
            : "border-gray-300 text-gray-800",
        addButton: isDark
            ? "bg-white text-black hover:bg-gray-200"
            : "bg-gray-900 text-white hover:bg-gray-700",
        saveButton: isDark
            ? "bg-white text-black hover:bg-gray-200"
            : "bg-gray-900 text-white hover:bg-gray-700",
    };

    const [formData, setFormData] = useState({
        bio: "",
        skills: [],
        socialLinks: {
            github: "",
            linkedin: "",
            twitter: "",
            website: "",
        },
        resumeUrl: "",
    });

    const [skillInput, setSkillInput] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem("codefolio_token");

                const response = await fetch(
                    `${API_ORIGIN}/api/users/profile`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to load profile");
                }

                const profile = data.profile || {};

                setFormData({
                    bio: profile.bio || "",
                    skills: profile.skills || [],
                    socialLinks: {
                        github: profile.socialLinks?.github || "",
                        linkedin: profile.socialLinks?.linkedin || "",
                        twitter: profile.socialLinks?.twitter || "",
                        website: profile.socialLinks?.website || "",
                    },
                    resumeUrl: profile.resumeUrl || "",
                });
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSocialChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            socialLinks: {
                ...prev.socialLinks,
                [name]: value,
            },
        }));
    };

    const addSkill = () => {
        const skill = skillInput.trim();

        if (!skill) return;

        const exists = formData.skills.some(
            (item) => item.toLowerCase() === skill.toLowerCase()
        );

        if (exists) {
            setError("This skill has already been added.");
            return;
        }

        setFormData((prev) => ({
            ...prev,
            skills: [...prev.skills, skill],
        }));

        setSkillInput("");
        setError("");
    };

    const removeSkill = (skillToRemove) => {
        setFormData((prev) => ({
            ...prev,
            skills: prev.skills.filter(
                (skill) => skill !== skillToRemove
            ),
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setMessage("");
        setError("");

        try {
            const token = localStorage.getItem("codefolio_token");

            const response = await fetch(
                `${API_ORIGIN}/api/users/profile`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(formData),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to save profile");
            }

            setMessage("Profile updated successfully!");
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className={`min-h-screen w-full min-w-0 flex flex-col md:flex-row transition-colors ${colors.page}`}>
            <Sidebar />

            <main className="flex-1 min-w-0 w-full">
                <Header />

                <div className="w-full max-w-5xl mx-auto p-4 sm:p-5 md:p-6 lg:p-8">

                    <div className="mb-6 sm:mb-8">
                        <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>
                            My Profile
                        </h1>

                        <p className={`${colors.muted} mt-2 text-sm sm:text-base`}>
                            Manage your professional information.
                        </p>
                    </div>

                    {loading ? (
                        <p className={colors.label}>
                            Loading profile...
                        </p>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6 md:space-y-8">

                            <section className={`border p-4 sm:p-5 md:p-6 min-w-0 ${colors.card}`}>
                                <h2 className={`text-lg sm:text-xl font-semibold mb-5 ${colors.text}`}>
                                    About Me
                                </h2>

                                <label className={`block text-sm mb-2 ${colors.label}`}>
                                    Professional Bio
                                </label>

                                <textarea
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    rows="5"
                                    placeholder="Write something about yourself..."
                                    className={`w-full min-w-0 border p-3 outline-none resize-y ${colors.input}`}
                                />
                            </section>

                            <section className={`border p-4 sm:p-5 md:p-6 min-w-0 ${colors.card}`}>
                                <h2 className={`text-lg sm:text-xl font-semibold mb-5 ${colors.text}`}>
                                    Skills
                                </h2>

                                <div className="flex flex-col sm:flex-row gap-3">
                                    <input
                                        value={skillInput}
                                        onChange={(e) => setSkillInput(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                e.preventDefault();
                                                addSkill();
                                            }
                                        }}
                                        placeholder="Enter a skill"
                                        className={`w-full min-w-0 flex-1 border p-3 outline-none ${colors.input}`}
                                    />

                                    <button
                                        type="button"
                                        onClick={addSkill}
                                        className={`w-full sm:w-auto px-5 py-3 font-semibold shrink-0 ${colors.addButton}`}
                                    >
                                        Add
                                    </button>
                                </div>

                                <div className="flex flex-wrap gap-2 mt-5">
                                    {formData.skills.map((skill) => (
                                        <button
                                            key={skill}
                                            type="button"
                                            onClick={() => removeSkill(skill)}
                                            className={`max-w-full break-words border px-3 py-2 text-sm hover:bg-red-500/20 hover:border-red-500 ${colors.skill}`}
                                            title="Remove skill"
                                        >
                                            {skill} ×
                                        </button>
                                    ))}
                                </div>
                            </section>

                            <section className={`border p-4 sm:p-5 md:p-6 min-w-0 ${colors.card}`}>
                                <h2 className={`text-lg sm:text-xl font-semibold mb-5 ${colors.text}`}>
                                    Social Links
                                </h2>

                                {Object.entries(formData.socialLinks).map(
                                    ([key, value]) => (
                                        <div key={key} className="mb-5 last:mb-0 min-w-0">
                                            <label className={`block text-sm mb-2 capitalize ${colors.label}`}>
                                                {key}
                                            </label>

                                            <input
                                                type="url"
                                                name={key}
                                                value={value}
                                                onChange={handleSocialChange}
                                                placeholder={`https://${key}.com/yourprofile`}
                                                className={`w-full min-w-0 border p-3 outline-none ${colors.input}`}
                                            />
                                        </div>
                                    )
                                )}
                            </section>

                            <section className={`border p-4 sm:p-5 md:p-6 min-w-0 ${colors.card}`}>
                                <h2 className={`text-lg sm:text-xl font-semibold mb-5 ${colors.text}`}>
                                    Resume
                                </h2>

                                <label className={`block text-sm mb-2 ${colors.label}`}>
                                    Resume URL
                                </label>

                                <input
                                    type="url"
                                    name="resumeUrl"
                                    value={formData.resumeUrl}
                                    onChange={handleChange}
                                    placeholder="https://example.com/resume.pdf"
                                    className={`w-full min-w-0 border p-3 outline-none ${colors.input}`}
                                />
                            </section>

                            {message && (
                                <p className="text-green-500 text-sm sm:text-base break-words">
                                    {message}
                                </p>
                            )}

                            {error && (
                                <p className="text-red-500 text-sm sm:text-base break-words">
                                    {error}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={saving}
                                className={`w-full sm:w-auto px-6 py-3 flex justify-center items-center gap-2 font-semibold disabled:opacity-50 ${colors.saveButton}`}
                            >
                                <Save size={18} />
                                {saving ? "Saving..." : "Save Profile"}
                            </button>

                        </form>
                    )}
                </div>
            </main>
        </div>
    );
}

export default Profile;
