
import { API_ORIGIN } from "../config/api";
import { useEffect, useState } from "react";
import { Lock, UserRound, Save, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

function Settings() {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    const [user, setUser] = useState({
        name: "",
        username: "",
        email: ""
    });

    const [passwords, setPasswords] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const colors = {
        text: isDark ? "text-white" : "text-gray-900",
        muted: isDark ? "text-gray-400" : "text-gray-600",
        subtle: isDark ? "text-gray-500" : "text-gray-500",
        card: isDark
            ? "border-white/10 bg-[#0d0d0d]"
            : "border-gray-200 bg-white",
        input: isDark
            ? "bg-[#111] border-white/10 text-white placeholder:text-gray-600"
            : "bg-gray-50 border-gray-300 text-gray-900 placeholder:text-gray-400",
        button: isDark
            ? "border-white/20 text-white hover:bg-white/10"
            : "border-gray-300 text-gray-800 hover:bg-gray-100"
    };

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("codefolio_token");

                if (!token) {
                    throw new Error("Please login first.");
                }

                const response = await fetch(
                    `${API_ORIGIN}/api/templates`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    setUser({
                        name: data.name || "",
                        username: data.username || "",
                        email: data.email || ""
                    });
                } else {
                    setError(data.message || "Unable to load account information.");
                }
            } catch (err) {
                setError(err.message || "Unable to load account information.");
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    const handlePasswordChange = (e) => {
        setPasswords({
            ...passwords,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        if (passwords.newPassword !== passwords.confirmPassword) {
            setError("New passwords do not match.");
            return;
        }

        if (passwords.newPassword.length < 8) {
            setError("New password must contain at least 8 characters.");
            return;
        }

        try {
            setSaving(true);

            const token = localStorage.getItem("codefolio_token");

            if (!token) {
                throw new Error("Please login first.");
            }

            const response = await fetch(
                `${API_ORIGIN}/api/auth/change-password`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        currentPassword: passwords.currentPassword,
                        newPassword: passwords.newPassword
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to change password.");
            }

            setMessage(data.message || "Password updated successfully.");

            setPasswords({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });

        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    const inputClass = `w-full min-w-0 border p-3 sm:p-3.5 text-sm sm:text-base outline-none transition focus:border-blue-500 ${colors.input}`;

    if (loading) {
        return (
            <div className={`min-h-[50vh] w-full flex items-center justify-center p-5 ${colors.muted}`}>
                Loading settings...
            </div>
        );
    }

    return (
        <div className={`w-full min-w-0 max-w-4xl p-4 sm:p-5 md:p-6 lg:p-8 ${colors.text}`}>

            {/* Page Header */}
            <div className="mb-6 sm:mb-8 md:mb-10">
                <h1 className="text-2xl sm:text-3xl font-semibold">
                    Settings
                </h1>

                <p className={`mt-2 text-sm sm:text-base ${colors.muted}`}>
                    Manage your account and security preferences.
                </p>
            </div>

            {/* Account Information */}
            <section className={`mb-6 sm:mb-8 border p-4 sm:p-5 md:p-6 ${colors.card}`}>

                <div className="mb-5 sm:mb-6 flex items-center gap-3">
                    <UserRound size={20} className="shrink-0" />

                    <h2 className="text-base sm:text-lg font-semibold">
                        Account Information
                    </h2>
                </div>

                <div className="space-y-4 sm:space-y-5">

                    <div>
                        <label className={`mb-2 block text-sm ${colors.muted}`}>
                            Full Name
                        </label>

                        <input
                            type="text"
                            value={user.name}
                            readOnly
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className={`mb-2 block text-sm ${colors.muted}`}>
                            Username
                        </label>

                        <input
                            type="text"
                            value={user.username}
                            readOnly
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className={`mb-2 block text-sm ${colors.muted}`}>
                            Email Address
                        </label>

                        <input
                            type="email"
                            value={user.email}
                            readOnly
                            className={inputClass}
                        />
                    </div>

                    <p className={`text-xs ${colors.subtle}`}>
                        Account information is currently read-only.
                    </p>
                </div>
            </section>

            {/* Appearance Settings */}
            <section className={`mb-6 sm:mb-8 border p-4 sm:p-5 md:p-6 ${colors.card}`}>

                <div className="mb-5 sm:mb-6 flex items-center gap-3">
                    {isDark ? (
                        <Moon size={20} className="shrink-0" />
                    ) : (
                        <Sun size={20} className="shrink-0" />
                    )}

                    <h2 className="text-base sm:text-lg font-semibold">
                        Appearance
                    </h2>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                    <div className="min-w-0">
                        <h3 className="text-sm font-medium">
                            Theme Preference
                        </h3>

                        <p className={`mt-1 text-sm ${colors.muted}`}>
                            Choose your preferred dashboard appearance.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={toggleTheme}
                        className={`w-full sm:w-auto shrink-0 justify-center flex items-center gap-2 border px-4 py-3 sm:py-2 transition text-sm ${colors.button}`}
                    >
                        {isDark ? (
                            <>
                                <Sun size={17} />
                                Light Mode
                            </>
                        ) : (
                            <>
                                <Moon size={17} />
                                Dark Mode
                            </>
                        )}
                    </button>
                </div>
            </section>

            {/* Change Password */}
            <section className={`border p-4 sm:p-5 md:p-6 ${colors.card}`}>

                <div className="mb-5 sm:mb-6 flex items-center gap-3">
                    <Lock size={20} className="shrink-0" />

                    <h2 className="text-base sm:text-lg font-semibold">
                        Change Password
                    </h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">

                    <div>
                        <label className={`mb-2 block text-sm ${colors.muted}`}>
                            Current Password
                        </label>

                        <input
                            type="password"
                            name="currentPassword"
                            value={passwords.currentPassword}
                            onChange={handlePasswordChange}
                            required
                            autoComplete="current-password"
                            className={inputClass}
                            placeholder="Enter current password"
                        />
                    </div>

                    <div>
                        <label className={`mb-2 block text-sm ${colors.muted}`}>
                            New Password
                        </label>

                        <input
                            type="password"
                            name="newPassword"
                            value={passwords.newPassword}
                            onChange={handlePasswordChange}
                            required
                            minLength={8}
                            autoComplete="new-password"
                            className={inputClass}
                            placeholder="Enter new password"
                        />
                    </div>

                    <div>
                        <label className={`mb-2 block text-sm ${colors.muted}`}>
                            Confirm New Password
                        </label>

                        <input
                            type="password"
                            name="confirmPassword"
                            value={passwords.confirmPassword}
                            onChange={handlePasswordChange}
                            required
                            autoComplete="new-password"
                            className={inputClass}
                            placeholder="Confirm new password"
                        />
                    </div>

                    {/* Messages */}
                    {error && (
                        <div className="border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500 break-words">
                            {error}
                        </div>
                    )}

                    {message && (
                        <div className="border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-600 break-words">
                            {message}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={saving}
                        className={`w-full sm:w-auto justify-center flex items-center gap-2 px-5 py-3 font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${
                            isDark
                                ? "bg-white text-black hover:bg-gray-200"
                                : "bg-gray-900 text-white hover:bg-gray-700"
                        }`}
                    >
                        <Save size={17} />

                        {saving ? "Updating..." : "Update Password"}
                    </button>

                </form>
            </section>

        </div>
    );
}

export default Settings;
