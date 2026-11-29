import { API_ORIGIN } from "../config/api";
import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar.jsx";
import Header from "../components/Header.jsx";

import { Check, Eye, Palette, Loader2 } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const API_URL = `${API_ORIGIN}/api/templates`;

function Templates() {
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
        outlineButton: isDark
            ? "border-white/20 text-white hover:bg-white hover:text-black"
            : "border-gray-300 text-gray-900 hover:bg-gray-900 hover:text-white",
        secondaryButton: isDark
            ? "bg-white text-black hover:bg-gray-200"
            : "bg-gray-900 text-white hover:bg-gray-700",
    };

    const [selectedTemplate, setSelectedTemplate] = useState("minimalist");
    const [activeTemplate, setActiveTemplate] = useState("minimalist");
    const [username, setUsername] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        const fetchTemplate = async () => {
            try {
                const token = localStorage.getItem("codefolio_token");

                if (!token) {
                    throw new Error("Please login first.");
                }

                const response = await fetch(API_URL, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Unable to load template.");
                }

                const currentTemplate = data.templateId || "minimalist";

                setSelectedTemplate(currentTemplate);
                setActiveTemplate(currentTemplate);
                setUsername(data.username || "");

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchTemplate();
    }, []);

    const handleSave = async () => {
        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const token = localStorage.getItem("codefolio_token");

            const response = await fetch(API_URL, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    templateId: selectedTemplate,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to update template.");
            }

            setActiveTemplate(data.templateId);
            setSuccess("Your portfolio template has been updated successfully.");

        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    const templates = [
        {
            id: "minimalist",
            name: "Minimalist",
            description: "A clean, professional portfolio with elegant typography and simple layouts.",
            tag: "Professional",
        },
        {
            id: "cyberpunk",
            name: "Cyberpunk",
            description: "A futuristic portfolio with neon accents and a bold developer aesthetic.",
            tag: "Creative",
        },
    ];

    return (
        <div className={`min-h-screen flex transition-colors ${colors.page}`}>
            <Sidebar />

            <main className="flex-1 min-w-0">
                <Header />

                <div className="p-8">

                    {/* Page Heading */}
                    <div className="mb-8">
                        <div className="flex items-center gap-3">
                            <Palette className="text-blue-500" size={25} />

                            <h1 className={`text-3xl font-bold ${colors.text}`}>
                                Portfolio Templates
                            </h1>
                        </div>

                        <p className={`${colors.muted} mt-3`}>
                            Choose a design that represents your developer identity.
                        </p>
                    </div>

                    {/* Messages */}
                    {error && (
                        <div className="border border-red-500/30 bg-red-500/10 text-red-500 p-4 mb-6">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="border border-green-500/30 bg-green-500/10 text-green-500 p-4 mb-6">
                            {success}
                        </div>
                    )}

                    {/* Current Template */}
                    <div className={`border p-6 mb-8 ${colors.card}`}>
                        <p className={`${colors.muted} text-sm`}>
                            CURRENTLY ACTIVE TEMPLATE
                        </p>

                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-3">
                            <div>
                                <h2 className={`text-xl font-semibold capitalize ${colors.text}`}>
                                    {loading ? "Loading..." : activeTemplate}
                                </h2>

                                <p className={`${colors.muted} text-sm mt-1`}>
                                    This design is currently used on your public portfolio.
                                </p>
                            </div>

                            {username && (
                                <a
                                    href={`/${username}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`border px-5 py-3 flex items-center gap-2 transition ${colors.outlineButton}`}
                                >
                                    <Eye size={17} />
                                    View Portfolio
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Template Cards */}
                    <div className="flex justify-between items-center mb-5">
                        <h2 className={`text-xl font-semibold ${colors.text}`}>
                            Available Designs
                        </h2>

                        <span className={`${colors.muted} text-sm`}>
                            02 Templates
                        </span>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                        {templates.map((template) => (
                            <div
                                key={template.id}
                                className={`border transition ${
                                    selectedTemplate === template.id
                                        ? "border-blue-500"
                                        : isDark
                                            ? "border-white/10 hover:border-white/30"
                                            : "border-gray-200 hover:border-gray-400"
                                } ${isDark ? "bg-[#111111]" : "bg-white"}`}
                            >
                                {/* Template Preview */}
                                <div className="p-5">
                                    {template.id === "minimalist" ? (
                                        <div className="bg-[#f4f4f4] text-black min-h-[230px] p-6">
                                            <div className="border-b border-gray-300 pb-3 flex justify-between">
                                                <span className="font-bold text-lg">
                                                    DEV.PORTFOLIO
                                                </span>

                                                <span className="text-xs text-gray-500">
                                                    HOME / WORK / CONTACT
                                                </span>
                                            </div>

                                            <div className="mt-8">
                                                <p className="text-xs text-gray-500">
                                                    HELLO, I'M A DEVELOPER
                                                </p>

                                                <h3 className="text-3xl font-bold mt-2">
                                                    Building Digital
                                                    <br />
                                                    Experiences.
                                                </h3>

                                                <p className="text-gray-500 text-sm mt-3">
                                                    Clean. Simple. Professional.
                                                </p>

                                                <div className="flex gap-3 mt-6">
                                                    <div className="bg-black text-white px-4 py-2 text-xs">
                                                        VIEW PROJECTS
                                                    </div>

                                                    <div className="border border-black px-4 py-2 text-xs">
                                                        CONTACT ME
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="bg-[#080b14] text-white min-h-[230px] p-6 border border-cyan-400/30">
                                            <div className="flex justify-between border-b border-cyan-400/30 pb-3">
                                                <span className="text-cyan-400 font-bold tracking-widest">
                                                    CODE.EXE
                                                </span>

                                                <span className="text-xs text-purple-400">
                                                    SYSTEM ONLINE
                                                </span>
                                            </div>

                                            <div className="mt-8">
                                                <p className="text-xs text-cyan-400 tracking-widest">
                                                    &gt; INITIALIZING DEVELOPER
                                                </p>

                                                <h3 className="text-3xl font-bold mt-3">
                                                    Welcome to my
                                                    <br />
                                                    <span className="text-cyan-400">
                                                        Digital World_
                                                    </span>
                                                </h3>

                                                <p className="text-gray-400 text-sm mt-3">
                                                    Future-focused. Code-driven.
                                                </p>

                                                <div className="flex gap-3 mt-6">
                                                    <div className="border border-cyan-400 text-cyan-400 px-4 py-2 text-xs">
                                                        EXPLORE
                                                    </div>

                                                    <div className="border border-purple-400 text-purple-400 px-4 py-2 text-xs">
                                                        CONNECT
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Template Information */}
                                <div className="px-5 pb-5">
                                    <div className="flex justify-between items-center">
                                        <h3 className={`text-xl font-semibold ${colors.text}`}>
                                            {template.name}
                                        </h3>

                                        <span className={`text-xs border px-3 py-1 ${isDark
                                            ? "text-gray-400 border-white/10"
                                            : "text-gray-600 border-gray-200"
                                            }`}>
                                            {template.tag}
                                        </span>
                                    </div>

                                    <p className={`${colors.muted} text-sm mt-3 leading-6`}>
                                        {template.description}
                                    </p>

                                    <div className="flex items-center justify-between mt-6">
                                        {activeTemplate === template.id ? (
                                            <span className="flex items-center gap-2 text-green-500 text-sm">
                                                <Check size={17} />
                                                Active Template
                                            </span>
                                        ) : (
                                            <span className={`${colors.muted} text-sm`}>
                                                {selectedTemplate === template.id
                                                    ? "Selected"
                                                    : "Not selected"}
                                            </span>
                                        )}

                                        <button
                                            onClick={() => {
                                                setSelectedTemplate(template.id);
                                                setError("");
                                                setSuccess("");
                                            }}
                                            disabled={loading || saving}
                                            className={`px-5 py-3 text-sm font-semibold transition disabled:opacity-50 ${
                                                selectedTemplate === template.id
                                                    ? "bg-blue-500/10 text-blue-500 border border-blue-500/40"
                                                    : colors.secondaryButton
                                            }`}
                                        >
                                            {selectedTemplate === template.id
                                                ? "Selected"
                                                : "Select Template"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Save Button */}
                    <div className="mt-8 flex justify-end">
                        <button
                            onClick={handleSave}
                            disabled={
                                loading ||
                                saving ||
                                selectedTemplate === activeTemplate
                            }
                            className={`px-7 py-3 font-semibold flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed ${colors.secondaryButton}`}
                        >
                            {saving && (
                                <Loader2 size={18} className="animate-spin" />
                            )}

                            {saving ? "Saving..." : "Save Changes"}
                        </button>
                    </div>

                </div>
            </main>
        </div>
    );
}

export default Templates;
