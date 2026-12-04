
import { API_ORIGIN } from "../config/api";
import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function ResetPassword() {
    const { token } = useParams();
    const navigate = useNavigate();
    const { theme } = useTheme();

    const isDark = theme === "dark";

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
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

        setError("");
        setMessage("");

        if (password.length < 8) {
            setError("Password must contain at least 8 characters");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                `${API_ORIGIN}/api/auth/reset-password/${token}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ password }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Password reset failed");
            }

            setMessage(data.message || "Password updated successfully.");

            setTimeout(() => {
                navigate("/login");
            }, 2000);

        } catch (err) {
            setError(err.message || "Password reset failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main
            className={`min-h-screen min-h-[100svh] ${colors.page} flex items-center justify-center px-4 py-8 sm:px-6 sm:py-10 transition-colors duration-300`}
        >
            <div className={`w-full max-w-md border ${colors.card} p-5 sm:p-7 md:p-8`}>
                <h1 className={`text-2xl sm:text-3xl font-bold ${colors.heading} break-words`}>
                    New Password
                </h1>

                <p className={`${colors.text} mt-2 mb-6 sm:mb-8 text-sm sm:text-base leading-relaxed`}>
                    Create a new password for your CodeFolio account.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="min-w-0">
                        <label
                            htmlFor="new-password"
                            className={`block ${colors.label} mb-2 text-sm`}
                        >
                            New Password
                        </label>

                        <input
                            id="new-password"
                            type="password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setError("");
                            }}
                            required
                            minLength={8}
                            autoComplete="new-password"
                            placeholder="Enter new password"
                            className={`w-full min-w-0 border p-3 text-base outline-none transition-colors ${colors.input}`}
                        />
                    </div>

                    <div className="min-w-0">
                        <label
                            htmlFor="confirm-password"
                            className={`block ${colors.label} mb-2 text-sm`}
                        >
                            Confirm Password
                        </label>

                        <input
                            id="confirm-password"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => {
                                setConfirmPassword(e.target.value);
                                setError("");
                            }}
                            required
                            autoComplete="new-password"
                            placeholder="Confirm new password"
                            className={`w-full min-w-0 border p-3 text-base outline-none transition-colors ${colors.input}`}
                        />
                    </div>

                    {error && (
                        <p
                            role="alert"
                            className="text-red-500 text-sm break-words leading-relaxed"
                        >
                            {error}
                        </p>
                    )}

                    {message && (
                        <p
                            role="status"
                            className="text-green-500 text-sm break-words leading-relaxed"
                        >
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading || !!message}
                        className={`w-full min-h-11 py-3 px-4 font-semibold text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${colors.button}`}
                    >
                        {loading ? "Updating..." : "Reset Password"}
                    </button>
                </form>

                <p className={`${colors.text} text-sm mt-6 text-center leading-relaxed`}>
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

export default ResetPassword;
