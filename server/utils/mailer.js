
const { createBrandedEmail } = require("./emailTemplates");

const sendBrandedEmail = async ({
    to,
    subject,
    replyTo,
    ...templateOptions
}) => {
    if (!to) {
        throw new Error("A recipient email address is required.");
    }

    if (!process.env.BREVO_API_KEY) {
        throw new Error("Brevo API key is not configured.");
    }

    const senderEmail =
        process.env.BREVO_SENDER_EMAIL || process.env.EMAIL_USER;

    if (!senderEmail) {
        throw new Error("Brevo sender email is not configured.");
    }

    const { html, text } = createBrandedEmail(templateOptions);

    const emailPayload = {
        sender: {
            name: "CodeFolio",
            email: senderEmail
        },
        to: [{ email: to }],
        subject,
        htmlContent: html,
        textContent: text,
        ...(replyTo
            ? { replyTo: { email: replyTo } }
            : {})
    };

    const response = await fetch(
        "https://api.brevo.com/v3/smtp/email",
        {
            method: "POST",
            headers: {
                "accept": "application/json",
                "api-key": process.env.BREVO_API_KEY,
                "content-type": "application/json"
            },
            body: JSON.stringify(emailPayload)
        }
    );

    if (!response.ok) {
        const errorDetails = await response.text();

        console.error("Brevo Email API Error:", errorDetails);

        throw new Error(
            `Email delivery failed (Brevo HTTP ${response.status})`
        );
    }

    return await response.json();
};

module.exports = { sendBrandedEmail };
