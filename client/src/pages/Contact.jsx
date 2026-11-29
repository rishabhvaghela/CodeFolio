
import { API_ORIGIN } from "../config/api";
import { useState } from "react";
import {
    Mail,
    Send,
    MessageSquare,
    ArrowLeft
} from "lucide-react";
import {
    useLocation,
    useNavigate
} from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Contact() {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const location = useLocation();
    const navigate = useNavigate();

    // Return to the page from which Contact was opened.
    const previousPage = location.state?.from || "/";

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const colors = {
        text: isDark ? "text-white" : "text-gray-900",
        muted: isDark ? "text-gray-400" : "text-gray-600",
        card: isDark
            ? "border-white/10 bg-[#0d0d0d]"
            : "border-gray-200 bg-white",
        input: isDark
            ? "bg-[#111] border-white/10 text-white placeholder:text-gray-600"
            : "bg-gray-50 border-gray-300 text-gray-900 placeholder:text-gray-400",
        button: isDark
            ? "bg-white text-black hover:bg-gray-200"
            : "bg-gray-900 text-white hover:bg-gray-700"
    };

    const inputClass = `w-full border p-3 outline-none transition focus:border-blue-500 ${colors.input}`;

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        setError("");
        setSuccess("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        const { name, email, subject, message } = formData;

        if (
            !name.trim() ||
            !email.trim() ||
            !subject.trim() ||
            !message.trim()
        ) {
            setError("Please fill in all fields.");
            return;
        }

        if (name.trim().length > 100) {
            setError("Name cannot exceed 100 characters.");
            return;
        }

        if (subject.trim().length > 150) {
            setError("Subject cannot exceed 150 characters.");
            return;
        }

        if (message.trim().length > 3000) {
            setError("Message cannot exceed 3000 characters.");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch(
                `${API_ORIGIN}/api/contact`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: name.trim(),
                        email: email.trim(),
                        subject: subject.trim(),
                        message: message.trim()
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to send your message."
                );
            }

            setSuccess(
                data.message || "Your message has been sent successfully!"
            );

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: ""
            });

        } catch (err) {
            setError(
                err.message || "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className={`min-h-screen transition-colors ${
                isDark
                    ? "bg-[#080808] text-white"
                    : "bg-gray-50 text-gray-900"
            }`}
        >
            <div className="mx-auto max-w-5xl px-6 py-10">

                {/* Back Navigation */}
                <button
                    type="button"
                    onClick={() => navigate(previousPage)}
                    className={`mb-10 inline-flex items-center gap-2 text-sm transition ${
                        isDark
                            ? "text-gray-400 hover:text-white"
                            : "text-gray-600 hover:text-black"
                    }`}
                >
                    <ArrowLeft size={17} />
                    Back
                </button>

                {/* Page Header */}
                <div className="mb-10 text-center">
                    <div className="mb-4 flex justify-center">
                        <div
                            className={`border p-4 ${
                                isDark
                                    ? "border-white/10 bg-white/5"
                                    : "border-gray-200 bg-white"
                            }`}
                        >
                            <Mail size={30} className="text-blue-500" />
                        </div>
                    </div>

                    <h1 className="text-3xl font-bold">
                        Contact Us
                    </h1>

                    <p className={`mt-3 text-sm ${colors.muted}`}>
                        Have a question or need help with CodeFolio?
                        <br />
                        Send us a message and we'll get back to you.
                    </p>
                </div>

                {/* Contact Form */}
                <div className="mx-auto max-w-2xl">
                    <section className={`border p-6 sm:p-8 ${colors.card}`}>

                        <div className="mb-7 flex items-center gap-3">
                            <MessageSquare
                                size={21}
                                className="text-blue-500"
                            />

                            <h2 className="text-lg font-semibold">
                                Send a Message
                            </h2>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5"
                        >
                            <div>
                                <label className={`mb-2 block text-sm ${colors.muted}`}>
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    maxLength={100}
                                    required
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className={`mb-2 block text-sm ${colors.muted}`}>
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email address"
                                    maxLength={254}
                                    required
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className={`mb-2 block text-sm ${colors.muted}`}>
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Enter message subject"
                                    maxLength={150}
                                    required
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className={`mb-2 block text-sm ${colors.muted}`}>
                                    Message
                                </label>

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message here..."
                                    rows={6}
                                    maxLength={3000}
                                    required
                                    className={`${inputClass} resize-y`}
                                />

                                <p className={`mt-1 text-right text-xs ${colors.muted}`}>
                                    {formData.message.length}/3000
                                </p>
                            </div>

                            {error && (
                                <div className="border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500">
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div className="border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-500">
                                    {success}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className={`flex w-full items-center justify-center gap-2 px-5 py-3 font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${colors.button}`}
                            >
                                <Send size={17} />

                                {loading
                                    ? "Sending Message..."
                                    : "Send Message"}
                            </button>
                        </form>
                    </section>

                    <p className={`mt-6 text-center text-xs ${colors.muted}`}>
                        Your message will be sent directly to the CodeFolio
                        support email.
                    </p>
                </div>

                {/* Footer */}
                <div className={`mt-12 border-t pt-6 text-center text-xs ${
                    isDark
                        ? "border-white/10 text-gray-500"
                        : "border-gray-200 text-gray-500"
                }`}>
                    © {new Date().getFullYear()} CodeFolio. All rights reserved.
                </div>

            </div>
        </div>
    );
}

export default Contact;
