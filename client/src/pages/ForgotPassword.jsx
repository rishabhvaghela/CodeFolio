
import { API_ORIGIN } from "../config/api";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function ForgotPassword() {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const colors = {
        page: isDark ? "bg-[#080808]" : "bg-[#f5f5f5]",
        card: isDark
            ? "bg-[#111111] border-white/10"
            : "bg-white border-black/10",
        heading: isDark ? "text-white" : "text-black",
        text: isDark ? "text-gray-500" : "text-gray-600",
        label: isDark ? "text-gray-300" : "text-gray-700",
        input: isDark
            ? "bg-[#080808] border-white/10 text-white placeholder:text-gray-600 focus:border-white"
            : "bg-[#f9f9f9] border-black/10 text-black placeholder:text-gray-400 focus:border-black",
        link: isDark
            ? "text-white hover:text-gray-300"
            : "text-black hover:text-gray-600",
        button: isDark
            ? "bg-white text-black hover:bg-gray-200"
            : "bg-black text-white hover:bg-gray-800",
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");
        setLoading(true);

        try {
            const response = await fetch(
                `${API_ORIGIN}/api/auth/forgot-password`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ email }),
                }
            );

            const contentType = response.headers.get("content-type") || "";

            let data;

            if (contentType.includes("application/json")) {
                data = await response.json();
            } else {
                const responseText = await response.text();

                console.error("Non-JSON API response:", responseText);

                throw new Error(
                    `Server returned an unexpected response (HTTP ${response.status}). Please check the API route.`
                );
            }

            if (!response.ok) {
                throw new Error(data.message || "Something went wrong");
            }

            setMessage(
                data.message ||
                "If your account exists, a reset link will be sent to your email."
            );

            setEmail("");
        } catch (err) {
            setError(err.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main
            className={`min-h-screen min-h-[100svh] ${colors.page} flex items-center justify-center px-4 py-8 sm:px-6 sm:py-10 transition-colors duration-300`}
        >
            <div
                className={`w-full max-w-md border ${colors.card} p-5 sm:p-7 md:p-8`}
            >
                <h1 className={`text-2xl sm:text-3xl font-bold ${colors.heading} break-words`}>
                    Reset Password
                </h1>

                <p className={`${colors.text} mt-2 mb-6 sm:mb-8 text-sm sm:text-base leading-relaxed`}>
                    Enter your registered email address to receive a password reset link.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="min-w-0">
                        <label
                            htmlFor="reset-email"
                            className={`block ${colors.label} mb-2 text-sm`}
                        >
                            Email Address
                        </label>

                        <input
                            id="reset-email"
                            type="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setError("");
                                setMessage("");
                            }}
                            required
                            autoComplete="email"
                            placeholder="Enter your registered email"
                            className={`w-full min-w-0 border p-3 text-base outline-none transition-colors ${colors.input}`}
                        />
                    </div>

                    {message && (
                        <p
                            role="status"
                            className="text-green-500 text-sm break-words leading-relaxed"
                        >
                            {message}
                        </p>
                    )}

                    {error && (
                        <p
                            role="alert"
                            className="text-red-500 text-sm break-words leading-relaxed"
                        >
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full min-h-11 py-3 px-4 font-semibold text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${colors.button}`}
                    >
                        {loading ? "Sending..." : "Send Reset Link"}
                    </button>
                </form>

                <p className={`${colors.text} text-sm mt-6 text-center leading-relaxed`}>
                    Remember your password?{" "}
                    <Link
                        to="/login"
                        className={`${colors.link} hover:underline font-medium`}
                    >
                        Back to Login
                    </Link>
                </p>
            </div>
        </main>
    );
}

export default ForgotPassword;
