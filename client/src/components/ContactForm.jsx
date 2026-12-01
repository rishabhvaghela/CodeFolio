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
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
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
            setFeedback(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                maxLength={100}
                required
                className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
            />

            <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                maxLength={254}
                required
                className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
            />

            <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                maxLength={3000}
                required
                rows={5}
                className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
            />

            <button
                type="submit"
                disabled={loading}
                className="bg-gray-900 px-6 py-3 text-white disabled:opacity-50"
            >
                {loading ? "Submitting..." : "Send Message"}
            </button>

            {feedback && (
                <p role="status" aria-live="polite" className="text-sm text-green-600">
                    {feedback}
                </p>
            )}
        </form>
    );
}

export default ContactForm;
