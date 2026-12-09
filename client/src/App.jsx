
import { useEffect, useState } from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    Outlet,
} from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import PublicPortfolio from "./pages/PublicPortfolio";
import Register from "./pages/Register";
import Login from "./pages/login";
import Profile from "./pages/Profile";
import PortfolioProfile from "./pages/PortfolioProfile";
import Projects from "./pages/Projects";
import Templates from "./pages/Templates";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Settings from "./pages/Settings";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import VerifyEmail from "./pages/VerifyEmail";

import FirstVisitLoader from "./components/FirstVisitLoader";


const FIRST_VISIT_KEY = "codefolio_first_visit_loader_seen";

// Protect dashboard pages from unauthenticated access.
function ProtectedRoute() {
    const token = localStorage.getItem("codefolio_token");

    return token ? <Outlet /> : <Navigate to="/" replace />;
}

function AppContent() {
    const [showLoader, setShowLoader] = useState(() => {
        try {
            return localStorage.getItem(FIRST_VISIT_KEY) !== "true";
        } catch {
            return false;
        }
    });

    useEffect(() => {
        if (!showLoader) return;

        let cancelled = false;
        const startTime = performance.now();

        const waitForImages = async () => {
            const images = Array.from(document.images).filter(
                (image) => image.loading !== "lazy"
            );

            await Promise.all(
                images.map((image) => {
                    if (image.complete) {
                        return image.decode?.().catch(() => { });
                    }

                    return new Promise((resolve) => {
                        image.addEventListener("load", resolve, { once: true });
                        image.addEventListener("error", resolve, { once: true });
                    });
                })
            );
        };

        const prepareApp = async () => {
            // Wait for fonts.
            if (document.fonts?.ready) {
                await document.fonts.ready;
            }

            // Allow the page to render behind the loader.
            await new Promise((resolve) => {
                requestAnimationFrame(() => {
                    requestAnimationFrame(resolve);
                });
            });

            // Wait for currently rendered, non-lazy images.
            await waitForImages();

            // Minimum loader visibility: 3 seconds.
            const elapsed = performance.now() - startTime;
            const remainingTime = Math.max(0, 3000 - elapsed);

            await new Promise((resolve) => {
                setTimeout(resolve, remainingTime);
            });

            if (cancelled) return;

            try {
                localStorage.setItem(FIRST_VISIT_KEY, "true");
            } catch {
                // Continue even if browser storage is unavailable.
            }

            setShowLoader(false);
        };

        prepareApp();

        return () => {
            cancelled = true;
        };
    }, [showLoader]);

    return (
        <>
            <Routes>
                {/* Landing page */}
                <Route path="/" element={<LandingPage />} />

                {/* Authentication */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/verify-email" element={<VerifyEmail />} />
                <Route
                    path="/forgot-password"
                    element={<ForgotPassword />}
                />
                <Route
                    path="/reset-password/:token"
                    element={<ResetPassword />}
                />

                {/* Protected Dashboard Pages */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route
                        path="/portfolio-profile"
                        element={<PortfolioProfile />}
                    />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/templates" element={<Templates />} />
                    <Route path="/settings" element={<Settings />} />
                </Route>

                {/* Contact */}
                <Route path="/contact" element={<Contact />} />

                {/* Public portfolio */}
                <Route path="/:username" element={<PublicPortfolio />} />

                {/* 404 */}
                <Route path="*" element={<NotFound />} />
            </Routes>

            {showLoader && <FirstVisitLoader />}
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <AppContent />
        </BrowserRouter>
    );
}

export default App;
