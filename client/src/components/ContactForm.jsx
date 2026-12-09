
import { API_ORIGIN } from "../config/api";
import { useState, useRef } from "react";

function ContactForm({ username, variant = "dark" }) {
    const isLight = variant === "light";

    // Prevent duplicate form submissions
    const submissionLock = useRef(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        topic: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);
    const [feedback, setFeedback] = useState("");
    const [feedbackType, setFeedbackType] = useState("");

    const inputClass = `
        w-full min-w-0 border px-4 py-4 text-sm outline-none
        transition-all duration-200
        ${
            isLight
                ? "border-[#deddd6] bg-white text-[#20201e] placeholder:text-[#aaa99f] focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10"
                : "border-white/15 bg-[#171717] text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
        }
    `;

    const labelClass = `
        mb-2 block text-xs font-semibold
        ${isLight ? "text-[#44433e]" : "text-gray-300"}
    `;

    const mutedText = isLight ? "text-[#898880]" : "text-gray-500";

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (feedback) {
            setFeedback("");
            setFeedbackType("");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Synchronous lock: prevents duplicate API requests
        if (submissionLock.current) return;

        if (formData.message.trim().length < 10) {
            setFeedback("Please enter a message with at least 10 characters.");
            setFeedbackType("error");
            return;
        }

        // Lock immediately, before starting the request
        submissionLock.current = true;
        setLoading(true);
        setFeedback("");
        setFeedbackType("");

        try {
            const message = formData.topic
                ? `Topic: ${formData.topic}\n\n${formData.message.trim()}`
                : formData.message.trim();

            const response = await fetch(
                `${API_ORIGIN}/api/contact/${encodeURIComponent(username)}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        name: formData.name.trim(),
                        email: formData.email.trim(),
                        message,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to send your message."
                );
            }

            setFeedback(
                data.message ||
                "Your message was sent successfully. Thank you for reaching out!"
            );
            setFeedbackType("success");

            setFormData({
                name: "",
                email: "",
                topic: "",
                message: "",
            });

        } catch (error) {
            setFeedback(
                error.message || "Something went wrong. Please try again."
            );
            setFeedbackType("error");

        } finally {
            setLoading(false);

            // Allow another submission after the request finishes
            submissionLock.current = false;
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full space-y-6">

            {/* Form introduction */}
            <div
                className={`border-b pb-6 ${
                    isLight ? "border-black/10" : "border-white/10"
                }`}
            >
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-600">
                            Contact Form
                        </p>

                        <h3
                            className={`font-serif text-2xl sm:text-3xl ${
                                isLight ? "text-[#20201e]" : "text-white"
                            }`}
                        >
                            Send me a message.
                        </h3>
                    </div>

                    <span className="hidden items-center gap-2 text-xs sm:flex">
                        <span className="h-2 w-2 rounded-full bg-green-500" />
                        <span className={mutedText}>Open to inquiries</span>
                        <span className="text-xl text-blue-600">✳</span>
                    </span>
                </div>

                <p className={`mt-3 text-sm leading-6 ${mutedText}`}>
                    Fill out the form below and I'll get back to you.
                </p>
            </div>

            {/* Name and email */}
            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <label htmlFor="contact-name" className={labelClass}>
                        Your Name <span className="text-red-500">*</span>
                    </label>

                    <input
                        id="contact-name"
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        maxLength={100}
                        autoComplete="name"
                        required
                        className={inputClass}
                    />
                </div>

                <div>
                    <label htmlFor="contact-email" className={labelClass}>
                        Email Address <span className="text-red-500">*</span>
                    </label>

                    <input
                        id="contact-email"
                        type="email"
                        name="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        maxLength={254}
                        autoComplete="email"
                        required
                        className={inputClass}
                    />
                </div>
            </div>

            {/* Topic */}
            <div>
                <label htmlFor="contact-topic" className={labelClass}>
                    What would you like to discuss?
                </label>

                <select
                    id="contact-topic"
                    name="topic"
                    value={formData.topic}
                    onChange={handleChange}
                    className={`${inputClass} cursor-pointer`}
                >
                    <option value="">Select a topic (optional)</option>
                    <option value="Project Collaboration">Project Collaboration</option>
                    <option value="Job Opportunity">Job Opportunity</option>
                    <option value="Freelance Work">Freelance Work</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Other">Other</option>
                </select>
            </div>

            {/* Message */}
            <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                    <label htmlFor="contact-message" className={labelClass}>
                        Your Message <span className="text-red-500">*</span>
                    </label>

                    <span className={`text-[10px] ${mutedText}`}>
                        {formData.message.length}/3000
                    </span>
                </div>

                <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell me about your project, idea, opportunity or question..."
                    value={formData.message}
                    onChange={handleChange}
                    maxLength={3000}
                    minLength={10}
                    required
                    rows={6}
                    className={`${inputClass} resize-y leading-7`}
                />

                <p className={`mt-2 text-xs ${mutedText}`}>
                    Please provide a few details so I can understand your inquiry.
                </p>
            </div>

            {/* Submit */}
            <button
                type="submit"
                disabled={loading}
                className="group flex min-h-14 w-full items-center justify-between gap-4 bg-blue-600 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
                <span>
                    {loading ? "Sending your message..." : "Send Message"}
                </span>

                <span className="text-xl transition-transform group-hover:translate-x-1">
                    {loading ? "..." : "↗"}
                </span>
            </button>

            {/* Feedback */}
            {feedback && (
                <div
                    role={feedbackType === "error" ? "alert" : "status"}
                    aria-live="polite"
                    className={`border p-4 text-sm leading-6 ${
                        feedbackType === "success"
                            ? isLight
                                ? "border-green-600/30 bg-green-50 text-green-800"
                                : "border-green-500/30 bg-green-500/10 text-green-400"
                            : isLight
                                ? "border-red-600/30 bg-red-50 text-red-700"
                                : "border-red-500/30 bg-red-500/10 text-red-400"
                    }`}
                >
                    <div className="flex items-start gap-3">
                        <span className="font-semibold">
                            {feedbackType === "success" ? "✓" : "!"}
                        </span>

                        <p className="break-words">{feedback}</p>
                    </div>
                </div>
            )}

            {/* Privacy note */}
            <div
                className={`flex items-start gap-3 border-t pt-5 ${
                    isLight ? "border-black/10" : "border-white/10"
                }`}
            >
                <span className="text-blue-600">✉</span>

                <p className={`text-xs leading-6 ${mutedText}`}>
                    Your contact details will only be used to respond to your inquiry.
                    Thank you for getting in touch.
                </p>
            </div>
        </form>
    );
}

export default ContactForm;
