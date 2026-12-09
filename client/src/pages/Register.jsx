
import { API_ORIGIN } from "../config/api";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Register() {
    const navigate = useNavigate();
    const { theme } = useTheme();

    const isDark = theme === "dark";

    const [formData, setFormData] = useState({
        name: "",
        username: "",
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
        button: isDark
            ? "bg-white text-black hover:bg-gray-200"
            : "bg-black text-white hover:bg-gray-800",
    };

    const inputClass = `w-full min-w-0 border p-3 sm:p-3.5 text-sm sm:text-base outline-none transition-colors ${colors.input}`;

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch(
                `${API_ORIGIN}/api/auth/register`,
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
                throw new Error(data.message || "Registration failed");
            }

            navigate("/verify-email", {
                state: {
                    email: formData.email,
                    emailSent: data.emailSent,
                },
            });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className={`min-h-screen w-full flex items-center justify-center px-4 py-6 sm:px-6 sm:py-10 transition-colors duration-300 ${colors.page}`}
        >
            <div
                className={`w-full max-w-md border p-5 sm:p-7 md:p-8 ${colors.card}`}
            >
                {/* Heading */}
                <div className="mb-6 sm:mb-8">
                    <h1 className={`text-2xl sm:text-3xl font-bold ${colors.heading}`}>
                        CodeFolio
                    </h1>

                    <p className={`${colors.text} mt-2 text-sm sm:text-base`}>
                        Create your developer account.
                    </p>
                </div>

                {/* Registration Form */}
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">

                    <div>
                        <label className={`block ${colors.label} mb-2 text-sm`}>
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            autoComplete="name"
                            placeholder="Enter your name"
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className={`block ${colors.label} mb-2 text-sm`}>
                            Username
                        </label>

                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                            autoComplete="username"
                            placeholder="Choose a username"
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className={`block ${colors.label} mb-2 text-sm`}>
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            autoComplete="email"
                            placeholder="Enter your email"
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className={`block ${colors.label} mb-2 text-sm`}>
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            minLength={8}
                            autoComplete="new-password"
                            placeholder="Create a password"
                            className={inputClass}
                        />
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="border border-red-500/30 bg-red-500/10 p-3 text-red-500 text-sm break-words">
                            {error}
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-3 sm:py-3.5 text-sm sm:text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${colors.button}`}
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>
                </form>

                {/* Login Link */}
                <p className={`${colors.text} text-sm mt-5 sm:mt-6 text-center leading-6`}>
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className={`${colors.link} hover:underline font-medium`}
                    >
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Register;
