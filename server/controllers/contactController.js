const User = require("../models/User");
const PortfolioProfile = require("../models/PortfolioProfile");
const { sendBrandedEmail } = require("../utils/mailer");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateContactFields = ({ name, email, message, subject }) => {
    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof message !== "string" ||
        (subject !== undefined && typeof subject !== "string")
    ) {
        return { error: "All fields are required" };
    }

    const clean = {
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        ...(subject !== undefined ? { subject: subject.trim() } : {})
    };

    if (
        !clean.name ||
        !clean.email ||
        !clean.message ||
        (subject !== undefined && !clean.subject)
    ) {
        return { error: "All fields are required" };
    }

    if (
        clean.name.length > 100 ||
        clean.email.length > 254 ||
        clean.message.length > 3000 ||
        (clean.subject && clean.subject.length > 150)
    ) {
        return { error: "Input exceeds the allowed length" };
    }

    if (!EMAIL_PATTERN.test(clean.email)) {
        return { error: "Please enter a valid email address" };
    }

    return { value: clean };
};

// Send a visitor's message to the owner of a public portfolio.
const sendContactMessage = async (req, res) => {
    try {
        const { username } = req.params;
        const validation = validateContactFields(req.body || {});

        if (validation.error) {
            return res.status(400).json({
                success: false,
                message: validation.error
            });
        }

        const { name, email, message } = validation.value;
        const normalizedUsername = String(username || "").trim().toLowerCase();

        const user = await User.findOne({
            username: normalizedUsername
        }).select("name email username");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Portfolio not found"
            });
        }

        const portfolioProfile = await PortfolioProfile
            .findOne({ userId: user._id })
            .select("contactEmail fullName");

        const recipientEmail = portfolioProfile?.contactEmail || user.email;
        const ownerName = portfolioProfile?.fullName || user.name;

        await sendBrandedEmail({
            to: recipientEmail,
            replyTo: email,
            subject: `New portfolio message from ${name}`,
            preheader: `You received a new message through ${user.username}'s CodeFolio portfolio.`,
            eyebrow: "PORTFOLIO MESSAGE",
            title: "Someone wants to connect",
            intro: `Hi ${ownerName}, you have received a new message through your public CodeFolio portfolio.`,
            details: [
                { label: "From", value: name },
                { label: "Email", value: email },
                { label: "Message", value: message }
            ],
            note: "You can reply directly to this email to respond to the sender."
        });

        return res.status(200).json({
            success: true,
            message: "Your message has been sent successfully"
        });
    } catch (error) {
        console.error("Contact Email Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to send message. Please try again later."
        });
    }
};

// Send a message submitted through CodeFolio's own Contact page to support.
const sendPlatformContactMessage = async (req, res) => {
    try {
        const validation = validateContactFields(req.body || {});

        if (validation.error || !validation.value.subject) {
            return res.status(400).json({
                success: false,
                message: validation.error || "All fields are required"
            });
        }

        const { name, email, subject, message } = validation.value;

        await sendBrandedEmail({
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: `CodeFolio support: ${subject}`,
            preheader: "A new message has been submitted through the CodeFolio contact page.",
            eyebrow: "CODEFOLIO SUPPORT",
            title: "New support message",
            intro: "A visitor has submitted a message through the CodeFolio Contact Us page.",
            details: [
                { label: "Name", value: name },
                { label: "Email", value: email },
                { label: "Subject", value: subject },
                { label: "Message", value: message }
            ],
            note: "Reply directly to this email to respond to the visitor."
        });

        return res.status(200).json({
            success: true,
            message: "Your message has been sent successfully"
        });
    } catch (error) {
        console.error("Platform Contact Email Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to send message. Please try again later."
        });
    }
};

module.exports = {
    sendContactMessage,
    sendPlatformContactMessage
};
