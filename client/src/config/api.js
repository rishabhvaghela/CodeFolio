
const configuredApiUrl = import.meta.env.VITE_API_URL;

export const API_ORIGIN = configuredApiUrl
    ? configuredApiUrl.replace(/\/$/, "")
    : import.meta.env.DEV
        ? "http://localhost:5000"
        : "";
