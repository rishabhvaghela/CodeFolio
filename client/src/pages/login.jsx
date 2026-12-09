
import { API_ORIGIN } from "../config/api";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Login() {
    const navigate = useNavigate();
    const { theme } = useTheme();

    const isDark = theme === "dark";

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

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
        secondaryLink: isDark
            ? "text-gray-400 hover:text-white"
            : "text-gray-500 hover:text-black",
        button: isDark
            ? "bg-white text-black hover:bg-gray-200"
            : "bg-black text-white hover:bg-gray-800",
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

        if (error) setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch(
                `${API_ORIGIN}/api/auth/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                if (data.requiresEmailVerification) {
                    navigate("/verify-email", {
                        state: {
                            email: data.email || formData.email,
                            emailSent: true,
                        },
                    });
                    return;
                }

                throw new Error(data.message || "Login failed");
            }

            if (!data.token) {
                throw new Error("Login response did not contain a token");
            }

            localStorage.setItem("codefolio_token", data.token);

            navigate("/dashboard");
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
                <h1
                    className={`text-2xl sm:text-3xl font-bold break-words ${colors.heading}`}
                >
                    CodeFolio
                </h1>

                <p className={`${colors.text} mt-2 mb-6 sm:mb-8 text-sm sm:text-base`}>
                    Login to your developer account.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="min-w-0">
                        <label
                            htmlFor="email"
                            className={`block ${colors.label} mb-2 text-sm`}
                        >
                            Email Address
                        </label>

                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            autoComplete="email"
                            placeholder="Enter your email"
                            className={`w-full min-w-0 border p-3 text-base outline-none transition-colors ${colors.input}`}
                        />
                    </div>

                    <div className="min-w-0">
                        <label
                            htmlFor="password"
                            className={`block ${colors.label} mb-2 text-sm`}
                        >
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            autoComplete="current-password"
                            placeholder="Enter your password"
                            className={`w-full min-w-0 border p-3 text-base outline-none transition-colors ${colors.input}`}
                        />

                        <div className="text-right mt-3">
                            <Link
                                to="/forgot-password"
                                className={`inline-block text-sm ${colors.secondaryLink} hover:underline`}
                            >
                                Forgot Password?
                            </Link>
                        </div>
                    </div>

                    {error && (
                        <p
                            role="alert"
                            className="text-red-500 text-sm break-words"
                        >
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full min-h-11 py-3 px-4 font-semibold text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${colors.button}`}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p className={`${colors.text} text-sm mt-6 text-center leading-relaxed`}>
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className={`${colors.link} hover:underline font-medium`}
                    >
                        Register
                    </Link>
                </p>
            </div>
        </main>
    );
}

export default Login;
