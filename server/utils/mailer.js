
const nodemailer = require("nodemailer");
const { createBrandedEmail } = require("./emailTemplates");

let transporter;

const getTransporter = () => {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        throw new Error(
            "Email service is not configured. Set EMAIL_USER and EMAIL_PASS."
        );
    }

    // Reuse the SMTP transporter instead of creating one for every email.
    if (!transporter) {
        transporter = nodemailer.createTransport({
            service: "gmail",
            pool: true,
            maxConnections: 3,
            maxMessages: 100,
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });
    }

    return transporter;
};

const sendBrandedEmail = async ({
    to,
    subject,
    replyTo,
    ...templateOptions
}) => {
    if (!to) {
        throw new Error("A recipient email address is required.");
    }

    const { html, text } = createBrandedEmail(templateOptions);
    const mailTransporter = getTransporter();

    return mailTransporter.sendMail({
        from: `"CodeFolio" <${process.env.EMAIL_USER}>`,
        to,
        ...(replyTo ? { replyTo } : {}),
        subject,
        html,
        text
    });
};

module.exports = { sendBrandedEmail };
