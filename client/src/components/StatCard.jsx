
import { useTheme } from "../context/ThemeContext";

function StatCard({ title, value, description }) {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <div
            className={`border p-6 transition-colors ${
                isDark
                    ? "border-white/10 bg-[#111111]"
                    : "border-gray-200 bg-white"
            }`}
        >
            <p className={`text-sm ${
                isDark ? "text-gray-400" : "text-gray-600"
            }`}>
                {title}
            </p>

            <h3 className={`text-3xl font-bold mt-3 ${
                isDark ? "text-white" : "text-gray-900"
            }`}>
                {value}
            </h3>

            <p className={`text-sm mt-2 ${
                isDark ? "text-gray-500" : "text-gray-500"
            }`}>
                {description}
            </p>
        </div>
    );
}

export default StatCard;
