
import { useTheme } from "../context/ThemeContext";

function StatCard({ title, value, description }) {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <div
            className={`min-w-0 w-full border p-4 transition-colors sm:p-5 md:p-6 ${
                isDark
                    ? "border-white/10 bg-[#111111]"
                    : "border-gray-200 bg-white"
            }`}
        >
            <p
                className={`break-words text-sm ${
                    isDark ? "text-gray-400" : "text-gray-600"
                }`}
            >
                {title}
            </p>

            <h3
                className={`mt-2 break-words text-2xl font-bold sm:mt-3 sm:text-3xl ${
                    isDark ? "text-white" : "text-gray-900"
                }`}
            >
                {value}
            </h3>

            <p
                className={`mt-2 break-words text-xs leading-relaxed sm:text-sm ${
                    isDark ? "text-gray-500" : "text-gray-500"
                }`}
            >
                {description}
            </p>
        </div>
    );
}

export default StatCard;
