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

function Sidebar() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const { theme } = useTheme();

    const isDark = theme === "dark";

    useEffect(() => {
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

                if (response.ok) {
                    setUsername(data.username);
                }
            } catch (error) {
                console.error("Unable to fetch portfolio username:", error);
            }
        };

        fetchUsername();
    }, []);

    const linkStyle = ({ isActive }) =>
        `flex items-center gap-3 p-3 transition ${isDark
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

    return (
        <aside
            className={`w-64 min-h-screen border-r p-6 flex flex-col transition-colors ${isDark
                ? "bg-[#0d0d0d] border-white/10 text-white"
                : "bg-white border-gray-200 text-black"
                }`}
        >

            <h1 className="text-2xl font-bold mb-10">
                Code<span className="text-blue-500">Folio</span>
            </h1>

            <p className={`text-xs mb-4 ${isDark ? "text-gray-500" : "text-gray-400"
                }`}>
                WORKSPACE
            </p>

            <nav className="space-y-2">

                <NavLink to="/dashboard" className={linkStyle}>
                    <LayoutDashboard size={18} />
                    Dashboard
                </NavLink>

                <NavLink to="/profile" className={linkStyle}>
                    <UserRound size={18} />
                    Account Profile
                </NavLink>

                <NavLink to="/portfolio-profile" className={linkStyle}>
                    <BriefcaseBusiness size={18} />
                    Portfolio Profile
                </NavLink>

                <NavLink to="/projects" className={linkStyle}>
                    <FolderKanban size={18} />
                    Projects
                </NavLink>

                <NavLink to="/templates" className={linkStyle}>
                    <Palette size={18} />
                    Templates
                </NavLink>

            </nav>

            <div className="mt-auto space-y-2">

                <button
                    onClick={handleMyWebsite}
                    disabled={!username}
                    className={`w-full flex items-center gap-3 p-3 text-left disabled:opacity-50 ${isDark
                        ? "text-gray-400 hover:text-white"
                        : "text-gray-600 hover:text-black"
                        }`}
                >
                    <Globe size={18} />
                    My Website
                </button>

                <NavLink to="/settings" className={linkStyle}>
                    <Settings size={18} />
                    Settings
                </NavLink>

                <NavLink to="/contact" state={{ from: "/dashboard" }} className={linkStyle}>
                    <Mail size={18} />
                    Contact Us
                </NavLink>

                <button
                    onClick={handleLogout}
                    className={`w-full flex items-center gap-3 p-3 text-left ${isDark
                        ? "text-gray-400 hover:text-white"
                        : "text-gray-600 hover:text-black"
                        }`}
                >
                    <LogOut size={18} />
                    Logout
                </button>

            </div>

        </aside>
    );
}

export default Sidebar;
