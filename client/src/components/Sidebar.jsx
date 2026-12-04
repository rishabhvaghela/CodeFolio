
import { API_ORIGIN } from "../config/api";
import { useEffect, useState } from "react";

import {
    LayoutDashboard,
    UserRound,
    BriefcaseBusiness,
    FolderKanban,
    Palette,
    Settings,
    Globe,
    LogOut,
    Mail
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function SidebarSkeleton({ isDark }) {
    const skeletonColor = isDark ? "bg-white/10" : "bg-gray-200";

    const Skeleton = ({ className = "" }) => (
        <div
            className={`relative overflow-hidden animate-pulse ${skeletonColor} ${className}`}
        />
    );

    return (
        <aside
            className={`w-full md:w-56 lg:w-64 md:min-h-screen md:h-screen md:sticky md:top-0 border-b md:border-b-0 md:border-r p-4 md:p-5 lg:p-6 flex flex-col ${
                isDark
                    ? "bg-[#0d0d0d] border-white/10"
                    : "bg-white border-gray-200"
            }`}
        >
            {/* Logo */}
            <div className="mb-4 md:mb-10">
                <Skeleton className="h-7 w-32" />
            </div>

            {/* Workspace */}
            <div className="hidden md:block mb-4">
                <Skeleton className="h-3 w-20" />
            </div>

            {/* Navigation Skeleton */}
            <div className="flex md:flex-col gap-2 overflow-hidden pb-2 md:pb-0">
                {[1, 2, 3, 4, 5].map((item) => (
                    <div
                        key={item}
                        className="shrink-0 flex items-center gap-3 p-3 w-fit md:w-full"
                    >
                        <Skeleton className="w-[18px] h-[18px]" />
                        <Skeleton className="h-3 w-20 md:w-28" />
                    </div>
                ))}
            </div>

            {/* Bottom Actions Skeleton */}
            <div className="flex md:flex-col gap-2 mt-3 md:mt-auto overflow-hidden pb-1 md:pb-0">
                {[1, 2, 3, 4].map((item) => (
                    <div
                        key={item}
                        className="shrink-0 flex items-center gap-3 p-3 w-fit md:w-full"
                    >
                        <Skeleton className="w-[18px] h-[18px]" />
                        <Skeleton className="h-3 w-20 md:w-28" />
                    </div>
                ))}
            </div>
        </aside>
    );
}

function Sidebar() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [loading, setLoading] = useState(true);

    const { theme } = useTheme();
    const isDark = theme === "dark";

    useEffect(() => {
        let isMounted = true;

        const fetchUsername = async () => {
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
                    setUsername(data.username || "");
                }
            } catch (error) {
                console.error("Unable to fetch portfolio username:", error);
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchUsername();

        return () => {
            isMounted = false;
        };
    }, []);

    const linkStyle = ({ isActive }) =>
        `flex shrink-0 items-center gap-2 md:gap-3 p-3 text-sm transition whitespace-nowrap ${
            isDark
                ? isActive
                    ? "bg-white/10 text-white"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                : isActive
                    ? "bg-black/10 text-black"
                    : "text-gray-600 hover:bg-black/5 hover:text-black"
        }`;

    const handleLogout = () => {
        localStorage.removeItem("codefolio_token");
        navigate("/", { replace: true });
    };

    const handleMyWebsite = () => {
        if (username) {
            window.open(`/${username}`, "_blank");
        } else {
            alert("Unable to find your portfolio username. Please try again.");
        }
    };

    const navItems = [
        { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { to: "/profile", label: "Account Profile", icon: UserRound },
        { to: "/portfolio-profile", label: "Portfolio Profile", icon: BriefcaseBusiness },
        { to: "/projects", label: "Projects", icon: FolderKanban },
        { to: "/templates", label: "Templates", icon: Palette },
    ];

    // Show complete sidebar skeleton while username loads
    if (loading) {
        return <SidebarSkeleton isDark={isDark} />;
    }

    return (
        <aside
            className={`w-full md:w-56 lg:w-64 md:min-h-screen md:h-screen md:sticky md:top-0 border-b md:border-b-0 md:border-r p-4 md:p-5 lg:p-6 flex flex-col transition-colors ${
                isDark
                    ? "bg-[#0d0d0d] border-white/10 text-white"
                    : "bg-white border-gray-200 text-black"
            }`}
        >
            {/* Brand */}
            <h1 className="text-xl md:text-2xl font-bold mb-4 md:mb-10 shrink-0">
                Code<span className="text-blue-500">Folio</span>
            </h1>

            {/* Workspace */}
            <p
                className={`hidden md:block text-xs mb-4 ${
                    isDark ? "text-gray-500" : "text-gray-400"
                }`}
            >
                WORKSPACE
            </p>

            {/* Navigation */}
            <nav className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-hide">
                {navItems.map(({ to, label, icon: Icon }) => (
                    <NavLink key={to} to={to} className={linkStyle}>
                        <Icon size={18} className="shrink-0" />
                        <span>{label}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Bottom Actions */}
            <div className="flex md:flex-col gap-2 mt-3 md:mt-auto overflow-x-auto md:overflow-visible pb-1 md:pb-0 scrollbar-hide">
                <button
                    onClick={handleMyWebsite}
                    disabled={!username}
                    className={`shrink-0 flex items-center gap-2 md:gap-3 p-3 text-sm text-left whitespace-nowrap disabled:opacity-50 transition ${
                        isDark
                            ? "text-gray-400 hover:text-white"
                            : "text-gray-600 hover:text-black"
                    }`}
                >
                    <Globe size={18} className="shrink-0" />
                    My Website
                </button>

                <NavLink to="/settings" className={linkStyle}>
                    <Settings size={18} />
                    Settings
                </NavLink>

                <NavLink
                    to="/contact"
                    state={{ from: "/dashboard" }}
                    className={linkStyle}
                >
                    <Mail size={18} />
                    Contact Us
                </NavLink>

                <button
                    onClick={handleLogout}
                    className={`shrink-0 flex items-center gap-2 md:gap-3 p-3 text-sm text-left whitespace-nowrap transition ${
                        isDark
                            ? "text-gray-400 hover:text-white"
                            : "text-gray-600 hover:text-black"
                    }`}
                >
                    <LogOut size={18} className="shrink-0" />
                    Logout
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;
