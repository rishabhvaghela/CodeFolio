
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";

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

// Protect dashboard pages from unauthenticated access.
function ProtectedRoute() {
    const token = localStorage.getItem("codefolio_token");

    return token ? <Outlet /> : <Navigate to="/" replace />;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Landing page */}
                <Route path="/" element={<LandingPage />} />

                {/* Authentication */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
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
        </BrowserRouter>
    );
}

export default App;
