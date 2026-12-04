
import { API_ORIGIN } from "../config/api";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    Bell,
    Search,
    User,
    LogOut,
    X,
    Mail
} from "lucide-react";

import { useTheme } from "../context/ThemeContext";

function HeaderSkeleton({ isDark }) {
    const skeletonColor = isDark ? "bg-white/10" : "bg-gray-200";

    const Skeleton = ({ className = "" }) => (
        <div
            className={`animate-pulse ${skeletonColor} ${className}`}
        />
    );

    return (
        <header
            className={`w-full min-w-0 min-h-20 border-b flex items-center justify-between gap-3 px-4 sm:px-5 md:px-8 py-3 ${
                isDark ? "border-white/10" : "border-gray-200"
            }`}
        >
            {/* Title Skeleton */}
            <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-3 w-52 max-w-full" />
            </div>

            {/* Actions Skeleton */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                <Skeleton className="w-9 h-9" />
                <Skeleton className="w-9 h-9" />
                <Skeleton className="w-9 h-9" />
            </div>
        </header>
    );
}

function Header() {
    const navigate = useNavigate();
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const [user, setUser] = useState({
        name: "User",
        username: ""
    });

    const [loading, setLoading] = useState(true);

    const [showSearch, setShowSearch] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const colors = {
        text: isDark ? "text-white" : "text-gray-900",
        muted: isDark ? "text-gray-400" : "text-gray-600",
        subtle: isDark ? "text-gray-500" : "text-gray-500",
        border: isDark ? "border-white/10" : "border-gray-200",
        panel: isDark
            ? "bg-[#111111] border-white/10"
            : "bg-white border-gray-200",
        hover: isDark
            ? "hover:bg-white/10 hover:text-white"
            : "hover:bg-gray-100 hover:text-gray-900"
    };

    useEffect(() => {
        let isMounted = true;

        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("codefolio_token");

                if (!token) return;

                const response = await fetch(
                    `${API_ORIGIN}/api/templates`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await response.json();

                if (response.ok && isMounted) {
                    setUser({
                        name: data.name || "User",
                        username: data.username || ""
                    });
                }
            } catch (error) {
                console.error("Unable to fetch user:", error);
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchUser();

        return () => {
            isMounted = false;
        };
    }, []);

    const initials = user.name
        .split(" ")
        .filter(Boolean)
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    const searchItems = [
        { name: "Dashboard", path: "/dashboard" },
        { name: "Profile", path: "/profile" },
        { name: "Projects", path: "/projects" },
        { name: "Templates", path: "/templates" },
        { name: "Settings", path: "/settings" },
        { name: "Contact Us", path: "/contact" }
    ];

    const filteredItems = searchItems.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleLogout = () => {
        localStorage.removeItem("codefolio_token");
        navigate("/login");
    };

    const closePanels = () => {
        setShowSearch(false);
        setShowNotifications(false);
        setShowProfile(false);
    };

    const iconButtonClass = `${colors.muted} transition p-2 ${
        isDark ? "hover:text-white" : "hover:text-black"
    }`;

    const menuItemClass = `flex items-center gap-3 px-3 py-2 text-sm ${colors.muted} ${colors.hover} transition`;

    // Show header skeleton while user data loads
    if (loading) {
        return <HeaderSkeleton isDark={isDark} />;
    }

    return (
        <header className={`w-full min-w-0 min-h-20 border-b ${colors.border} flex items-center justify-between gap-3 px-4 sm:px-5 md:px-8 py-3 relative`}>

            {/* HEADER TITLE */}
            <div className="min-w-0">
                <h2 className={`${colors.text} text-lg sm:text-xl font-semibold`}>
                    Dashboard
                </h2>

                <p className={`${colors.subtle} text-xs sm:text-sm truncate`}>
                    Manage your developer portfolio
                </p>
            </div>

            {/* HEADER ACTIONS */}
            <div className="flex items-center gap-1 sm:gap-3 shrink-0">

                {/* SEARCH */}
                <button
                    type="button"
                    onClick={() => {
                        setShowSearch(!showSearch);
                        setShowNotifications(false);
                        setShowProfile(false);
                    }}
                    className={iconButtonClass}
                    aria-label="Search"
                >
                    <Search size={19} />
                </button>

                {/* NOTIFICATIONS */}
                <button
                    type="button"
                    onClick={() => {
                        setShowNotifications(!showNotifications);
                        setShowSearch(false);
                        setShowProfile(false);
                    }}
                    className={iconButtonClass}
                    aria-label="Notifications"
                >
                    <Bell size={19} />
                </button>

                {/* PROFILE ICON */}
                <button
                    type="button"
                    onClick={() => {
                        setShowProfile(!showProfile);
                        setShowSearch(false);
                        setShowNotifications(false);
                    }}
                    title={user.name}
                    aria-label="Profile menu"
                    className="w-9 h-9 shrink-0 bg-blue-600 flex items-center justify-center text-white font-semibold hover:bg-blue-500 transition"
                >
                    {initials || "U"}
                </button>
            </div>

            {/* SEARCH PANEL */}
            {showSearch && (
                <div className={`absolute left-3 right-3 sm:left-auto sm:right-20 top-full mt-2 z-50 w-auto sm:w-80 max-w-full border shadow-xl ${colors.panel}`}>

                    <div className={`flex items-center border-b ${colors.border} px-3`}>
                        <Search size={17} className={`${colors.subtle} shrink-0`} />

                        <input
                            type="text"
                            autoFocus
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search pages..."
                            className={`w-full min-w-0 bg-transparent p-3 text-sm outline-none ${colors.text}`}
                        />

                        <button
                            type="button"
                            onClick={() => {
                                setShowSearch(false);
                                setSearchQuery("");
                            }}
                            className={colors.subtle}
                            aria-label="Close search"
                        >
                            <X size={16} />
                        </button>
                    </div>

                    <div className="p-2">
                        {filteredItems.length > 0 ? (
                            filteredItems.map((item) => (
                                <button
                                    key={item.path}
                                    type="button"
                                    onClick={() => {
                                        navigate(item.path);
                                        closePanels();
                                        setSearchQuery("");
                                    }}
                                    className={`w-full text-left px-3 py-2 text-sm ${colors.muted} ${colors.hover} transition`}
                                >
                                    {item.name}
                                </button>
                            ))
                        ) : (
                            <p className={`${colors.subtle} text-sm p-3`}>
                                No results found.
                            </p>
                        )}
                    </div>
                </div>
            )}

            {/* NOTIFICATION PANEL */}
            {showNotifications && (
                <div className={`absolute left-3 right-3 sm:left-auto sm:right-16 top-full mt-2 z-50 w-auto sm:w-80 max-w-full border shadow-xl ${colors.panel}`}>

                    <div className={`flex justify-between items-center p-4 border-b ${colors.border}`}>
                        <h3 className={`${colors.text} font-semibold`}>
                            Notifications
                        </h3>

                        <button
                            type="button"
                            onClick={() => setShowNotifications(false)}
                            className={colors.subtle}
                            aria-label="Close notifications"
                        >
                            <X size={17} />
                        </button>
                    </div>

                    <div className="p-8 text-center">
                        <Bell
                            size={25}
                            className={`${colors.subtle} mx-auto mb-3`}
                        />

                        <p className={`${colors.muted} text-sm`}>
                            You're all caught up!
                        </p>

                        <p className={`${colors.subtle} text-xs mt-2`}>
                            No new notifications.
                        </p>
                    </div>
                </div>
            )}

            {/* PROFILE MENU */}
            {showProfile && (
                <div className={`absolute left-3 right-3 sm:left-auto sm:right-4 top-full mt-2 z-50 w-auto sm:w-64 max-w-full border shadow-xl ${colors.panel}`}>

                    <div className={`p-4 border-b ${colors.border}`}>
                        <p className={`${colors.text} text-sm font-semibold break-words`}>
                            {user.name}
                        </p>

                        <p className={`${colors.subtle} text-xs mt-1`}>
                            Developer Account
                        </p>
                    </div>

                    <div className="p-2">
                        <Link
                            to="/profile"
                            onClick={closePanels}
                            className={menuItemClass}
                        >
                            <User size={16} />
                            My Profile
                        </Link>

                        <Link
                            to="/contact"
                            onClick={closePanels}
                            className={menuItemClass}
                        >
                            <Mail size={16} />
                            Contact Us
                        </Link>

                        <button
                            type="button"
                            onClick={handleLogout}
                            className={`w-full flex items-center gap-3 px-3 py-2 text-sm text-red-500 ${
                                isDark ? "hover:bg-white/10" : "hover:bg-gray-100"
                            }`}
                        >
                            <LogOut size={16} />
                            Logout
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
}

export default Header;
