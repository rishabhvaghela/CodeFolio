
import { API_ORIGIN } from "../config/api";
import { useEffect, useState } from "react";
import {
    Save,
    Plus,
    Trash2,
    UserRound,
    ExternalLink,
    FileText,
} from "lucide-react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import Header from "../components/Header.jsx";
import { useTheme } from "../context/ThemeContext";

const API = `${API_ORIGIN}/api`;

const EMPTY_PROFILE = {
    fullName: "",
    professionalTitle: "",
    profileImage: "",
    shortIntro: "",
    bio: "",
    location: "",
    contactEmail: "",
    resumeUrl: "",
    socialLinks: {
        github: "",
        linkedin: "",
        twitter: "",
        website: "",
    },
};

const CATEGORIES = ["Frontend", "Backend", "DevOps", "Other"];

export default function PortfolioProfile() {
    const { theme } = useTheme();
    const dark = theme === "dark";

    const [profile, setProfile] = useState(EMPTY_PROFILE);
    const [skillGroups, setSkillGroups] = useState([]);
    const [category, setCategory] = useState("Frontend");
    const [skillInput, setSkillInput] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [uploadingResume, setUploadingResume] = useState(false);

    const [notice, setNotice] = useState("");
    const [error, setError] = useState("");

    const token = localStorage.getItem("codefolio_token");

    const panel = dark
        ? "border-white/10 bg-[#111]"
        : "border-gray-200 bg-white";

    const field = `w-full min-w-0 border p-3 outline-none ${
        dark
            ? "border-white/10 bg-[#080808] text-white placeholder:text-gray-600 focus:border-white"
            : "border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 focus:border-gray-900"
    }`;

    const label = `mb-2 block text-sm ${
        dark ? "text-gray-400" : "text-gray-700"
    }`;

    const heading = dark ? "text-white" : "text-gray-900";

    // Convert local upload paths into complete URLs.
    const getFileUrl = (value) => {
        if (!value) return "";

        if (/^https?:\/\//i.test(value)) {
            return value;
        }

        return `${API_ORIGIN.replace(/\/+$/, "")}${
            value.startsWith("/") ? "" : "/"
        }${value}`;
    };

    const getProfileImageSrc = (value) => getFileUrl(value);

    const isUploadedResume = profile.resumeUrl.startsWith(
        "/uploads/resumes/"
    );

    // Load portfolio profile and skills.
    const loadData = async () => {
        try {
            const headers = {
                Authorization: `Bearer ${token}`,
            };

            const [profileRes, skillsRes] = await Promise.all([
                fetch(`${API}/users/portfolio-profile`, { headers }),
                fetch(`${API}/skills`, { headers }),
            ]);

            const [profileData, skillsData] = await Promise.all([
                profileRes.json(),
                skillsRes.json(),
            ]);

            if (!profileRes.ok) {
                throw new Error(
                    profileData.message ||
                    "Unable to load portfolio profile"
                );
            }

            if (!skillsRes.ok) {
                throw new Error(
                    skillsData.message ||
                    "Unable to load skills"
                );
            }

            setProfile({
                ...EMPTY_PROFILE,
                ...(profileData.profile || {}),
                shortIntro: profileData.profile?.shortIntro || "",
                socialLinks: {
                    ...EMPTY_PROFILE.socialLinks,
                    ...(profileData.profile?.socialLinks || {}),
                },
            });

            setSkillGroups(skillsData.skills || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    // Handle normal profile fields.
    const change = (e) => {
        setProfile((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    // Handle social links.
    const changeSocial = (e) => {
        setProfile((prev) => ({
            ...prev,
            socialLinks: {
                ...prev.socialLinks,
                [e.target.name]: e.target.value,
            },
        }));
    };

    // Upload profile photo.
    const uploadProfileImage = async (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        setError("");
        setNotice("");

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            setError(
                "Only JPG, PNG and WebP images are allowed."
            );
            e.target.value = "";
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setError("Image size must not exceed 2 MB.");
            e.target.value = "";
            return;
        }

        setUploading(true);

        try {
            const formData = new FormData();
            formData.append("profileImage", file);

            const response = await fetch(
                `${API}/users/portfolio-profile/upload-image`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                    body: formData,
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Image upload failed."
                );
            }

            setProfile((prev) => ({
                ...prev,
                profileImage: data.profileImage,
            }));

            setNotice(
                "Profile photo uploaded successfully."
            );
        } catch (err) {
            setError(err.message);
        } finally {
            setUploading(false);
            e.target.value = "";
        }
    };

    // Upload PDF resume.
    const uploadResume = async (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        setError("");
        setNotice("");

        if (
            file.type !== "application/pdf" ||
            !file.name.toLowerCase().endsWith(".pdf")
        ) {
            setError("Only PDF resume files are allowed.");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Resume size must not exceed 5 MB.");
            e.target.value = "";
            return;
        }

        setUploadingResume(true);

        try {
            const formData = new FormData();
            formData.append("resume", file);

            const response = await fetch(
                `${API}/users/portfolio-profile/upload-resume`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                    body: formData,
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Resume upload failed."
                );
            }

            setProfile((prev) => ({
                ...prev,
                resumeUrl: data.resumeUrl,
            }));

            setNotice("Resume uploaded successfully.");
        } catch (err) {
            setError(err.message);
        } finally {
            setUploadingResume(false);
            e.target.value = "";
        }
    };

    // Save portfolio profile.
    const saveProfile = async (e) => {
        e.preventDefault();

        setSaving(true);
        setNotice("");
        setError("");

        try {
            const response = await fetch(
                `${API}/users/portfolio-profile`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(profile),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message ||
                    "Unable to save portfolio profile"
                );
            }

            setProfile({
                ...EMPTY_PROFILE,
                ...data.profile,
                shortIntro: data.profile?.shortIntro || "",
                socialLinks: {
                    ...EMPTY_PROFILE.socialLinks,
                    ...data.profile.socialLinks,
                },
            });

            setNotice(
                "Portfolio profile saved successfully."
            );
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    // Add technical skill.
    const addSkill = async () => {
        const value = skillInput.trim();

        if (!value) return;

        setError("");
        setNotice("");

        try {
            const existing = skillGroups.find(
                (group) => group.category === category
            );

            const nextSkills = [
                ...new Set([
                    ...(existing?.skills || []),
                    value,
                ]),
            ];

            const response = await fetch(
                existing
                    ? `${API}/skills/${existing._id}`
                    : `${API}/skills`,
                {
                    method: existing ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        category,
                        skills: nextSkills,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to add skill"
                );
            }

            setSkillGroups((groups) =>
                existing
                    ? groups.map((g) =>
                        g._id === existing._id
                            ? data.skill
                            : g
                    )
                    : [data.skill, ...groups]
            );

            setSkillInput("");
        } catch (err) {
            setError(err.message);
        }
    };

    // Remove technical skill.
    const removeSkill = async (group, skill) => {
        try {
            const nextSkills = group.skills.filter(
                (item) => item !== skill
            );

            let response;

            if (nextSkills.length) {
                response = await fetch(
                    `${API}/skills/${group._id}`,
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                        },
                        body: JSON.stringify({
                            skills: nextSkills,
                        }),
                    }
                );
            } else {
                response = await fetch(
                    `${API}/skills/${group._id}`,
                    {
                        method: "DELETE",
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to remove skill"
                );
            }

            setSkillGroups((groups) =>
                nextSkills.length
                    ? groups.map((g) =>
                        g._id === group._id
                            ? data.skill
                            : g
                    )
                    : groups.filter(
                        (g) => g._id !== group._id
                    )
            );
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div
            className={`flex min-h-screen w-full min-w-0 flex-col transition-colors md:flex-row ${
                dark ? "bg-[#080808]" : "bg-gray-50"
            }`}
        >
            <Sidebar />

            <main className="min-w-0 w-full flex-1">
                <Header />

                <div className="mx-auto w-full max-w-5xl min-w-0 p-4 sm:p-5 md:p-6 lg:p-8">

                    {/* Page heading */}
                    <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end">
                        <div className="min-w-0">
                            <p
                                className={`mb-2 text-xs uppercase tracking-[0.2em] ${
                                    dark ? "text-blue-400" : "text-blue-600"
                                }`}
                            >
                                Public website content
                            </p>

                            <h1 className={`text-2xl font-bold sm:text-3xl ${heading}`}>
                                Portfolio Profile
                            </h1>

                            <p
                                className={`mt-2 text-sm break-words sm:text-base ${
                                    dark ? "text-gray-500" : "text-gray-600"
                                }`}
                            >
                                This information appears on your developer
                                portfolio, not your CodeFolio account.
                            </p>
                        </div>

                        <Link
                            to="/profile"
                            className={`text-sm underline shrink-0 ${
                                dark ? "text-gray-300" : "text-gray-700"
                            }`}
                        >
                            Go to CodeFolio Profile
                        </Link>
                    </div>

                    {notice && (
                        <p className="mb-5 break-words border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-500">
                            {notice}
                        </p>
                    )}

                    {error && (
                        <p className="mb-5 break-words border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500">
                            {error}
                        </p>
                    )}

                    {loading ? (
                        <p
                            className={
                                dark
                                    ? "text-gray-400"
                                    : "text-gray-600"
                            }
                        >
                            Loading portfolio profile...
                        </p>
                    ) : (
                        <>
                            <form
                                onSubmit={saveProfile}
                                className="min-w-0 space-y-5 sm:space-y-6"
                            >
                                {/* Basic Information */}
                                <section className={`min-w-0 border p-4 sm:p-5 md:p-6 ${panel}`}>
                                    <div className="mb-5 flex items-center gap-3">
                                        <UserRound
                                            className={
                                                dark
                                                    ? "text-blue-400"
                                                    : "text-blue-600"
                                            }
                                        />

                                        <h2 className={`text-lg font-semibold sm:text-xl ${heading}`}>
                                            Basic Information
                                        </h2>
                                    </div>

                                    <div className="grid min-w-0 gap-5 md:grid-cols-2">
                                        <div className="min-w-0">
                                            <label className={label}>
                                                Full Name
                                            </label>

                                            <input
                                                className={field}
                                                name="fullName"
                                                value={profile.fullName}
                                                onChange={change}
                                                placeholder="Your professional name"
                                            />
                                        </div>

                                        <div className="min-w-0">
                                            <label className={label}>
                                                Professional Title
                                            </label>

                                            <input
                                                className={field}
                                                name="professionalTitle"
                                                value={profile.professionalTitle}
                                                onChange={change}
                                                placeholder="e.g. Full Stack Developer"
                                            />
                                        </div>

                                        {/* Profile Photo Upload */}
                                        <div className="min-w-0 md:col-span-2">
                                            <label className={label}>
                                                Profile Photo
                                            </label>

                                            <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center">
                                                <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden border border-white/10 bg-black">
                                                    {profile.profileImage ? (
                                                        <img
                                                            src={getProfileImageSrc(
                                                                profile.profileImage
                                                            )}
                                                            alt="Profile preview"
                                                            className="h-full w-full object-cover"
                                                        />
                                                    ) : (
                                                        <UserRound
                                                            size={42}
                                                            className="text-gray-500"
                                                        />
                                                    )}
                                                </div>

                                                <div className="min-w-0 flex-1">
                                                    <label className={label}>
                                                        Upload a profile photo
                                                    </label>

                                                    <input
                                                        type="file"
                                                        accept="image/jpeg,image/png,image/webp"
                                                        onChange={uploadProfileImage}
                                                        disabled={uploading}
                                                        className={`w-full min-w-0 border p-3 text-sm ${
                                                            dark
                                                                ? "border-white/10 bg-[#080808] text-gray-300"
                                                                : "border-gray-300 bg-white text-gray-700"
                                                        }`}
                                                    />

                                                    <p className="mt-2 text-xs text-gray-500">
                                                        JPG, PNG or WebP.
                                                        Maximum size: 2 MB.
                                                    </p>

                                                    {uploading && (
                                                        <p className="mt-2 text-sm text-blue-500">
                                                            Uploading image...
                                                        </p>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="mt-4 min-w-0">
                                                <label className={label}>
                                                    Or use an existing image URL
                                                </label>

                                                <input
                                                    type="url"
                                                    className={field}
                                                    name="profileImage"
                                                    value={
                                                        profile.profileImage.startsWith(
                                                            "/uploads/"
                                                        )
                                                            ? ""
                                                            : profile.profileImage
                                                    }
                                                    onChange={change}
                                                    placeholder="https://example.com/photo.jpg"
                                                />
                                            </div>
                                        </div>

                                        <div className="min-w-0">
                                            <label className={label}>
                                                Location
                                            </label>

                                            <input
                                                className={field}
                                                name="location"
                                                value={profile.location}
                                                onChange={change}
                                                placeholder="City, Country"
                                            />
                                        </div>

                                        <div className="min-w-0">
                                            <label className={label}>
                                                Professional Contact Email
                                            </label>

                                            <input
                                                className={field}
                                                type="email"
                                                name="contactEmail"
                                                value={profile.contactEmail}
                                                onChange={change}
                                                placeholder="you@example.com"
                                            />
                                        </div>
                                    </div>

                                    {/* Resume Upload */}
                                    <div className="mt-6 min-w-0 border-t border-white/10 pt-6">
                                        <div className="mb-4 flex items-center gap-3">
                                            <FileText
                                                size={20}
                                                className={
                                                    dark
                                                        ? "text-blue-400"
                                                        : "text-blue-600"
                                                }
                                            />

                                            <h3 className={`text-base font-semibold sm:text-lg ${heading}`}>
                                                Resume / CV
                                            </h3>
                                        </div>

                                        <div className="min-w-0 space-y-4">
                                            <div className="min-w-0">
                                                <label className={label}>
                                                    Upload your resume (PDF)
                                                </label>

                                                <input
                                                    type="file"
                                                    accept=".pdf,application/pdf"
                                                    onChange={uploadResume}
                                                    disabled={uploadingResume}
                                                    className={`w-full min-w-0 border p-3 text-sm ${
                                                        dark
                                                            ? "border-white/10 bg-[#080808] text-gray-300"
                                                            : "border-gray-300 bg-white text-gray-700"
                                                    }`}
                                                />

                                                <p className="mt-2 text-xs text-gray-500">
                                                    PDF format only. Maximum size: 5 MB.
                                                </p>

                                                {uploadingResume && (
                                                    <p className="mt-2 text-sm text-blue-500">
                                                        Uploading resume...
                                                    </p>
                                                )}
                                            </div>

                                            {profile.resumeUrl && (
                                                <div
                                                    className={`flex min-w-0 flex-col items-start justify-between gap-3 border p-4 sm:flex-row sm:items-center ${
                                                        dark
                                                            ? "border-white/10 bg-[#080808]"
                                                            : "border-gray-200 bg-gray-50"
                                                    }`}
                                                >
                                                    <div className="flex min-w-0 items-center gap-3">
                                                        <FileText
                                                            size={24}
                                                            className="shrink-0 text-blue-500"
                                                        />

                                                        <div className="min-w-0">
                                                            <p className={`font-medium ${heading}`}>
                                                                Resume available
                                                            </p>

                                                            <p className="text-xs text-gray-500">
                                                                {isUploadedResume
                                                                    ? "Uploaded PDF resume"
                                                                    : "External resume link"}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <a
                                                        href={getFileUrl(profile.resumeUrl)}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex shrink-0 items-center gap-2 text-sm text-blue-500 underline"
                                                    >
                                                        View Resume
                                                        <ExternalLink size={15} />
                                                    </a>
                                                </div>
                                            )}

                                            <div className="min-w-0">
                                                <label className={label}>
                                                    Or use an existing resume URL
                                                </label>

                                                <input
                                                    type="url"
                                                    className={field}
                                                    name="resumeUrl"
                                                    value={
                                                        isUploadedResume
                                                            ? ""
                                                            : profile.resumeUrl
                                                    }
                                                    onChange={change}
                                                    placeholder="https://example.com/resume.pdf"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Short Hero Introduction */}
                                    <div className="mt-5 min-w-0">
                                        <label className={label}>
                                            Short Introduction (Hero Section)
                                        </label>

                                        <textarea
                                            className={field}
                                            rows="3"
                                            name="shortIntro"
                                            value={profile.shortIntro}
                                            onChange={change}
                                            placeholder="Write a short introduction displayed beside your profile photo..."
                                        />

                                        <p className="mt-2 text-xs text-gray-500">
                                            Keep it short and engaging. This appears
                                            in your portfolio Hero section.
                                        </p>
                                    </div>

                                    {/* Full About Me */}
                                    <div className="mt-5 min-w-0">
                                        <label className={label}>
                                            About Me (Full Description)
                                        </label>

                                        <textarea
                                            className={field}
                                            rows="5"
                                            name="bio"
                                            value={profile.bio}
                                            onChange={change}
                                            placeholder="Introduce yourself, your experience and what you build..."
                                        />
                                    </div>
                                </section>

                                {/* Social Links */}
                                <section className={`min-w-0 border p-4 sm:p-5 md:p-6 ${panel}`}>
                                    <h2 className={`mb-5 text-lg font-semibold sm:text-xl ${heading}`}>
                                        Social Links
                                    </h2>

                                    <div className="grid min-w-0 gap-5 md:grid-cols-2">
                                        {Object.entries(profile.socialLinks).map(
                                            ([key, value]) => (
                                                <div key={key} className="min-w-0">
                                                    <label className={label}>
                                                        {key[0].toUpperCase() +
                                                            key.slice(1)} URL
                                                    </label>

                                                    <input
                                                        type="url"
                                                        className={field}
                                                        name={key}
                                                        value={value}
                                                        onChange={changeSocial}
                                                        placeholder={`https://${key}.com/username`}
                                                    />
                                                </div>
                                            )
                                        )}
                                    </div>
                                </section>

                                {/* Save Profile */}
                                <div className="flex justify-stretch sm:justify-end">
                                    <button
                                        type="submit"
                                        disabled={
                                            saving ||
                                            uploading ||
                                            uploadingResume
                                        }
                                        className={`flex w-full items-center justify-center gap-2 px-6 py-3 font-medium disabled:opacity-50 sm:w-auto ${
                                            dark
                                                ? "bg-white text-black"
                                                : "bg-gray-900 text-white"
                                        }`}
                                    >
                                        <Save size={17} />

                                        {saving
                                            ? "Saving..."
                                            : "Save Portfolio Profile"}
                                    </button>
                                </div>
                            </form>

                            {/* Technical Skills */}
                            <section className={`mt-6 min-w-0 border p-4 sm:p-5 md:p-6 ${panel}`}>
                                <h2 className={`text-lg font-semibold sm:text-xl ${heading}`}>
                                    Technical Skills
                                </h2>

                                <p
                                    className={`mt-1 text-sm ${
                                        dark ? "text-gray-500" : "text-gray-600"
                                    }`}
                                >
                                    Add skills by category. These are displayed
                                    on your public portfolio.
                                </p>

                                <div className="mt-5 flex min-w-0 flex-col gap-3 sm:flex-row">
                                    <select
                                        className={`${field} sm:max-w-48`}
                                        value={category}
                                        onChange={(e) =>
                                            setCategory(e.target.value)
                                        }
                                    >
                                        {CATEGORIES.map((item) => (
                                            <option key={item} value={item}>
                                                {item}
                                            </option>
                                        ))}
                                    </select>

                                    <input
                                        className={field}
                                        value={skillInput}
                                        onChange={(e) =>
                                            setSkillInput(e.target.value)
                                        }
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                e.preventDefault();
                                                addSkill();
                                            }
                                        }}
                                        placeholder="e.g. React, Node.js, Docker"
                                    />

                                    <button
                                        type="button"
                                        onClick={addSkill}
                                        className={`flex w-full shrink-0 items-center justify-center gap-2 px-5 py-3 sm:w-auto ${
                                            dark
                                                ? "bg-white text-black"
                                                : "bg-gray-900 text-white"
                                        }`}
                                    >
                                        <Plus size={17} />
                                        Add
                                    </button>
                                </div>

                                <div className="mt-6 space-y-5">
                                    {CATEGORIES.map((cat) => {
                                        const group = skillGroups.find(
                                            (item) => item.category === cat
                                        );

                                        return (
                                            <div key={cat} className="min-w-0">
                                                <h3 className={`mb-3 font-semibold ${heading}`}>
                                                    {cat}
                                                </h3>

                                                <div className="flex flex-wrap gap-2">
                                                    {(group?.skills || []).map(
                                                        (skill) => (
                                                            <span
                                                                key={skill}
                                                                className={`inline-flex max-w-full items-center gap-2 break-words border px-3 py-2 text-sm ${
                                                                    dark
                                                                        ? "border-white/15 text-gray-200"
                                                                        : "border-gray-300 text-gray-800"
                                                                }`}
                                                            >
                                                                <span className="break-all">
                                                                    {skill}
                                                                </span>

                                                                <button
                                                                    type="button"
                                                                    aria-label={`Remove ${skill}`}
                                                                    onClick={() =>
                                                                        removeSkill(
                                                                            group,
                                                                            skill
                                                                        )
                                                                    }
                                                                    className="shrink-0 text-red-500"
                                                                >
                                                                    <Trash2 size={14} />
                                                                </button>
                                                            </span>
                                                        )
                                                    )}

                                                    {!group?.skills?.length && (
                                                        <span
                                                            className={`text-sm ${
                                                                dark
                                                                    ? "text-gray-600"
                                                                    : "text-gray-400"
                                                            }`}
                                                        >
                                                            No skills added yet.
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </section>

                            {/* Public Portfolio Information */}
                            <div
                                className={`mt-6 flex min-w-0 items-start gap-2 break-words text-sm ${
                                    dark
                                        ? "text-gray-500"
                                        : "text-gray-600"
                                }`}
                            >
                                <ExternalLink size={15} className="mt-0.5 shrink-0" />

                                <span>
                                    Your public portfolio uses this profile
                                    with your selected template.
                                </span>
                            </div>
                        </>
                    )}
                </div>
            </main>
        </div>
    );
}
