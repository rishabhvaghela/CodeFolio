
import { API_ORIGIN } from "../config/api";
import { useState } from "react";

function ContactForm({ username }) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);
    const [feedback, setFeedback] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        setLoading(true);
        setFeedback("");

        try {
            const response = await fetch(
                `${API_ORIGIN}/api/contact/${encodeURIComponent(username)}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to send message");
            }

            setFeedback(
                data.message || "Your message has been received successfully!"
            );

            setFormData({
                name: "",
                email: "",
                message: ""
            });
        } catch (error) {
            setFeedback(error.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="mt-6 sm:mt-8 w-full min-w-0 space-y-3 sm:space-y-4"
        >
            <input
                type="text"
                name="name"
                placeholder="Your Name"
                aria-label="Your Name"
                value={formData.name}
                onChange={handleChange}
                maxLength={100}
                required
                autoComplete="name"
                className="block w-full min-w-0 rounded-none border border-gray-300 px-3 py-3 text-base outline-none transition-colors focus:border-blue-500 sm:px-4"
            />

            <input
                type="email"
                name="email"
                placeholder="Your Email"
                aria-label="Your Email"
                value={formData.email}
                onChange={handleChange}
                maxLength={254}
                required
                autoComplete="email"
                className="block w-full min-w-0 rounded-none border border-gray-300 px-3 py-3 text-base outline-none transition-colors focus:border-blue-500 sm:px-4"
            />

            <textarea
                name="message"
                placeholder="Your Message"
                aria-label="Your Message"
                value={formData.message}
                onChange={handleChange}
                maxLength={3000}
                required
                rows={5}
                className="block w-full min-w-0 resize-y rounded-none border border-gray-300 px-3 py-3 text-base outline-none transition-colors focus:border-blue-500 sm:px-4"
            />

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-gray-900 px-5 py-3 text-base text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-6"
            >
                {loading ? "Submitting..." : "Send Message"}
            </button>

            {feedback && (
                <p
                    role="status"
                    aria-live="polite"
                    className="break-words text-sm leading-relaxed text-green-600"
                >
                    {feedback}
                </p>
            )}
        </form>
    );
}

export default ContactForm;
