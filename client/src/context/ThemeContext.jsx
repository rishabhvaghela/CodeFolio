
import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("codefolio_theme") || "dark";
    });

    useEffect(() => {
        document.documentElement.classList.toggle(
            "light",
            theme === "light"
        );

        document.documentElement.classList.toggle(
            "dark",
            theme === "dark"
        );

        localStorage.setItem("codefolio_theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((current) =>
            current === "dark" ? "light" : "dark"
        );
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}
