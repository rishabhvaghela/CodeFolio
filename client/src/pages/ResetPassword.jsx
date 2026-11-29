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

            setMessage(data.message);

            setTimeout(() => {
                navigate("/login");
            }, 2000);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className={`min-h-screen ${colors.page} flex items-center justify-center px-5 transition-colors duration-300`}
        >
            <div className={`w-full max-w-md border ${colors.card} p-8`}>
                <h1 className={`text-3xl font-bold ${colors.heading}`}>
                    New Password
                </h1>

                <p className={`${colors.text} mt-2 mb-8`}>
                    Create a new password for your CodeFolio account.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className={`block ${colors.label} mb-2 text-sm`}>
                            New Password
                        </label>

                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={8}
                            placeholder="Enter new password"
                            className={`w-full border p-3 outline-none transition-colors ${colors.input}`}
                        />
                    </div>

                    <div>
                        <label className={`block ${colors.label} mb-2 text-sm`}>
                            Confirm Password
                        </label>

                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            placeholder="Confirm new password"
                            className={`w-full border p-3 outline-none transition-colors ${colors.input}`}
                        />
                    </div>

                    {error && (
                        <p className="text-red-500 text-sm">
                            {error}
                        </p>
                    )}

                    {message && (
                        <p className="text-green-500 text-sm">
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading || !!message}
                        className={`w-full py-3 font-semibold disabled:opacity-50 transition-colors ${colors.button}`}
                    >
                        {loading ? "Updating..." : "Reset Password"}
                    </button>
                </form>

                <p className={`${colors.text} text-sm mt-6 text-center`}>
                    <Link
                        to="/login"
                        className={`${colors.link} hover:underline`}
                    >
                        Back to Login
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default ResetPassword;
