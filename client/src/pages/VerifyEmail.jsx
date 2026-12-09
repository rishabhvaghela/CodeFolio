
import { API_ORIGIN } from "../config/api";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function VerifyEmail() {
    const navigate = useNavigate();
    const location = useLocation();
    const { theme } = useTheme();

    const isDark = theme === "dark";

    const [email, setEmail] = useState(
        location.state?.email || ""
    );

    const [otp, setOtp] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState(
        location.state?.emailSent === false
            ? "Your account was created, but the verification email could not be sent. You can request another OTP."
            : ""
    );

    const [loading, setLoading] = useState(false);
    const [resending, setResending] = useState(false);
    const [countdown, setCountdown] = useState(0);

    const colors = {
        page: isDark ? "bg-[#080808]" : "bg-[#f5f5f5]",
        card: isDark
            ? "bg-[#111111] border-white/10"
            : "bg-white border-black/10",
        heading: isDark ? "text-white" : "text-black",
        text: isDark ? "text-gray-500" : "text-gray-600",
        label: isDark ? "text-gray-300" : "text-gray-700",
        input: isDark
            ? "bg-[#080808] border-white/10 text-white placeholder:text-gray-600 focus:border-white"
            : "bg-[#f9f9f9] border-black/10 text-black placeholder:text-gray-400 focus:border-black",
        link: isDark
            ? "text-white hover:text-gray-300"
            : "text-black hover:text-gray-600",
        button: isDark
            ? "bg-white text-black hover:bg-gray-200"
            : "bg-black text-white hover:bg-gray-800",

        otpBox: isDark
            ? "bg-[#080808] border-white/15 text-white"
            : "bg-[#f9f9f9] border-black/15 text-black",

        otpActive: isDark
            ? "border-white bg-white/10"
            : "border-black bg-black/5",

        otpFilled: isDark
            ? "border-white/40"
            : "border-black/40",
    };

    useEffect(() => {
        if (countdown <= 0) return;

        const timer = setTimeout(() => {
            setCountdown((previous) => previous - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [countdown]);

    const handleOtpChange = (value) => {
        const digits = value.replace(/\D/g, "").slice(0, 6);

        setOtp(digits);
        setError("");
    };

    const handleOtpPaste = (e) => {
        e.preventDefault();

        const pastedText = e.clipboardData.getData("text");
        handleOtpChange(pastedText);
    };

    const handleVerify = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (!email.trim()) {
            setError("Please enter your email address.");
            return;
        }

        if (!/^\d{6}$/.test(otp)) {
            setError("Please enter a valid 6-digit OTP.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                `${API_ORIGIN}/api/auth/verify-email`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email: email.trim(),
                        otp,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "OTP verification failed.");
            }

            setMessage("Email verified successfully. Redirecting to login...");

            setTimeout(() => {
                navigate("/login", { replace: true });
            }, 1500);
        } catch (err) {
            setError(err.message || "Verification failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleResend = async () => {
        setError("");
        setMessage("");

        if (!email.trim()) {
            setError("Please enter your email address.");
            return;
        }

        setResending(true);

        try {
            const response = await fetch(
                `${API_ORIGIN}/api/auth/resend-verification-otp`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email: email.trim(),
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to resend OTP.");
            }

            setMessage(data.message || "A new verification OTP has been sent.");
            setCountdown(60);
            setOtp("");
        } catch (err) {
            setError(err.message || "Unable to resend OTP.");
        } finally {
            setResending(false);
        }
    };

    return (
        <main
            className={`min-h-screen min-h-[100svh] ${colors.page} flex items-center justify-center px-4 py-8 sm:px-6 sm:py-10 transition-colors duration-300`}
        >
            <div
                className={`w-full max-w-md border ${colors.card} p-5 sm:p-7 md:p-8`}
            >
                <h1 className={`text-2xl sm:text-3xl font-bold ${colors.heading}`}>
                    CodeFolio
                </h1>

                <p className={`${colors.text} mt-2 mb-6 text-sm sm:text-base`}>
                    Verify your email address.
                </p>

                <div className="mb-6">
                    <h2 className={`text-lg font-semibold ${colors.heading}`}>
                        Email Verification
                    </h2>

                    <p className={`${colors.text} mt-2 text-sm leading-relaxed`}>
                        Enter the 6-digit verification code sent to your email.
                        The code expires after 10 minutes.
                    </p>
                </div>

                <form onSubmit={handleVerify} className="space-y-5">
                    <div>
                        <label
                            htmlFor="verification-email"
                            className={`block ${colors.label} mb-2 text-sm`}
                        >
                            Email Address
                        </label>

                        <input
                            id="verification-email"
                            type="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setError("");
                            }}
                            required
                            autoComplete="email"
                            placeholder="Enter your registered email"
                            className={`w-full min-w-0 border p-3 text-base outline-none transition-colors ${colors.input}`}
                        />
                    </div>

                    {/* MODERN OTP INPUT */}
                    <div>
                        <label
                            htmlFor="verification-otp"
                            className={`block ${colors.label} mb-3 text-sm`}
                        >
                            Verification Code
                        </label>

                        <div className="relative">
                            <div
                                className="grid grid-cols-6 gap-2 sm:gap-3"
                                aria-hidden="true"
                            >
                                {Array.from({ length: 6 }, (_, index) => {
                                    const digit = otp[index] || "";
                                    const isActive = index === otp.length && otp.length < 6;

                                    return (
                                        <div
                                            key={index}
                                            className={`
                                                aspect-square flex items-center justify-center
                                                border text-xl sm:text-2xl font-bold
                                                transition-all duration-200
                                                ${colors.otpBox}
                                                ${digit ? colors.otpFilled : ""}
                                                ${isActive ? "otp-active-box" : ""}
                                            `}
                                            style={{
                                                minWidth: 0,
                                            }}
                                        >
                                            {digit || (
                                                <span className={`w-1.5 h-1.5 rounded-full ${
                                                    isDark ? "bg-white/20" : "bg-black/20"
                                                }`} />
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            <input
                                id="verification-otp"
                                type="text"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                maxLength={6}
                                value={otp}
                                onChange={(e) => handleOtpChange(e.target.value)}
                                onPaste={handleOtpPaste}
                                aria-label="Enter your six-digit verification code"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-text"
                            />
                        </div>

                        <style>
                            {`
                                #verification-otp:focus + .otp-focus-indicator {
                                    display: block;
                                }

                                .otp-active-box {
                                    border-width: 2px;
                                }

                                @media (prefers-reduced-motion: no-preference) {
                                    #verification-otp:focus ~ .otp-focus-indicator {
                                        opacity: 1;
                                    }
                                }

                                .relative:focus-within .otp-active-box {
                                    border-color: ${isDark ? "#ffffff" : "#09090b"};
                                    background: ${isDark ? "#202020" : "#eeeeee"};
                                }
                            `}
                        </style>

                        <p className={`${colors.text} mt-3 text-xs`}>
                            Enter the code or paste all 6 digits.
                        </p>
                    </div>

                    {error && (
                        <p
                            role="alert"
                            className="border border-red-500/30 bg-red-500/10 p-3 text-red-500 text-sm break-words"
                        >
                            {error}
                        </p>
                    )}

                    {message && (
                        <p
                            role="status"
                            className="border border-green-500/30 bg-green-500/10 p-3 text-green-600 text-sm break-words"
                        >
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full min-h-11 py-3 px-4 font-semibold text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${colors.button}`}
                    >
                        {loading ? "Verifying..." : "Verify Email"}
                    </button>
                </form>

                <div className="mt-5 text-center">
                    <button
                        type="button"
                        onClick={handleResend}
                        disabled={resending || countdown > 0}
                        className={`text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed ${colors.link}`}
                    >
                        {resending
                            ? "Sending OTP..."
                            : countdown > 0
                                ? `Resend OTP in ${countdown}s`
                                : "Resend OTP"}
                    </button>
                </div>

                <p className={`${colors.text} text-sm mt-6 text-center`}>
                    Already verified?{" "}
                    <Link
                        to="/login"
                        className={`${colors.link} hover:underline font-medium`}
                    >
                        Login
                    </Link>
                </p>
            </div>
        </main>
    );
}

export default VerifyEmail;
