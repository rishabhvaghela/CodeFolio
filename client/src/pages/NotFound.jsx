
import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <main className="min-h-screen min-h-[100svh] bg-black text-white flex flex-col justify-center items-center px-4 py-10 text-center">
            <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold leading-none">
                404
            </h1>

            <h2 className="text-xl sm:text-2xl font-semibold mt-4">
                Page Not Found
            </h2>

            <p className="text-gray-400 text-sm sm:text-base mt-3 max-w-sm leading-relaxed">
                The page you're looking for doesn't exist or may have been moved.
            </p>

            <Link
                to="/"
                className="inline-flex items-center justify-center min-h-11 mt-6 px-6 py-3 border border-white text-sm font-semibold hover:bg-white hover:text-black transition-colors"
            >
                Go Home
            </Link>
        </main>
    );
}
