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

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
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

            navigate("/login");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className={`min-h-screen ${colors.page} flex items-center justify-center px-5 py-10 transition-colors duration-300`}
        >
            <div className={`w-full max-w-md border ${colors.card} p-8`}>
                <h1 className={`text-3xl font-bold ${colors.heading}`}>
                    CodeFolio
                </h1>

                <p className={`${colors.text} mt-2 mb-8`}>
                    Create your developer account.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className={`block ${colors.label} mb-2 text-sm`}>
                            Full Name
                        </label>

                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Enter your name"
                            className={`w-full border p-3 outline-none transition-colors ${colors.input}`}
                        />
                    </div>

                    <div>
                        <label className={`block ${colors.label} mb-2 text-sm`}>
                            Username
                        </label>

                        <input
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                            placeholder="Choose a username"
                            className={`w-full border p-3 outline-none transition-colors ${colors.input}`}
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
                            placeholder="Enter your email"
                            className={`w-full border p-3 outline-none transition-colors ${colors.input}`}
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
                            minLength={6}
                            placeholder="Create a password"
                            className={`w-full border p-3 outline-none transition-colors ${colors.input}`}
                        />
                    </div>

                    {error && (
                        <p className="text-red-500 text-sm">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-3 font-semibold disabled:opacity-50 transition-colors ${colors.button}`}
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>
                </form>

                <p className={`${colors.text} text-sm mt-6 text-center`}>
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className={`${colors.link} hover:underline`}
                    >
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Register;
