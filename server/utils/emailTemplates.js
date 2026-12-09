
const escapeHtml = (value = "") =>
    String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);

const createBrandedEmail = ({
    preheader = "A message from CodeFolio",
    eyebrow = "CODEFOLIO",
    title,
    intro = "",
    paragraphs = [],
    details = [],
    button,
    note = ""
}) => {
    const safeTitle = escapeHtml(title);
    const safeIntro = escapeHtml(intro);
    const safePreheader = escapeHtml(preheader);
    const safeEyebrow = escapeHtml(eyebrow);

    const otpDetail = details.find(
        (item) =>
            item &&
            item.label &&
            /verification code|otp/i.test(item.label)
    );

    const regularDetails = details.filter(
        (item) => item && item !== otpDetail
    );

    const paragraphHtml = paragraphs
        .filter(Boolean)
        .map((paragraph) => `
            <tr>
                <td class="paragraph"
                    style="padding:0 0 15px;color:#52525b;font-size:15px;line-height:1.8;">
                    ${escapeHtml(paragraph)}
                </td>
            </tr>
        `)
        .join("");

    const otpHtml = otpDetail ? `
        <tr>
            <td align="center" style="padding:10px 0 26px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
                    style="width:100%;background:#f4f4f5;border:1px solid #e4e4e7;">
                    <tr>
                        <td align="center" style="padding:22px 12px 10px;color:#71717a;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">
                            YOUR VERIFICATION CODE
                        </td>
                    </tr>
                    <tr>
                        <td align="center" class="otp-code"
                            style="padding:0 8px 22px;color:#09090b;font-size:34px;font-weight:800;letter-spacing:8px;line-height:1.4;overflow-wrap:anywhere;">
                            ${escapeHtml(otpDetail.value)}
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    ` : "";

    const detailHtml = regularDetails
        .map((item) => `
            <tr>
                <td class="detail-label"
                    style="padding:14px 15px;border-bottom:1px solid #e4e4e7;color:#71717a;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;width:125px;vertical-align:top;">
                    ${escapeHtml(item.label)}
                </td>
                <td class="detail-value"
                    style="padding:14px 15px;border-bottom:1px solid #e4e4e7;color:#18181b;font-size:14px;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word;">
                    ${escapeHtml(item.value)}
                </td>
            </tr>
        `)
        .join("");

    const detailsHtml = regularDetails.length ? `
        <tr>
            <td style="padding:8px 0 24px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
                    style="width:100%;border:1px solid #e4e4e7;border-collapse:collapse;">
                    ${detailHtml}
                </table>
            </td>
        </tr>
    ` : "";

    const buttonHtml = button?.url && button?.label ? `
        <tr>
            <td style="padding:10px 0 24px;">
                <table role="presentation" cellspacing="0" cellpadding="0">
                    <tr>
                        <td align="center" bgcolor="#09090b">
                            <a class="action-button"
                               href="${escapeHtml(button.url)}"
                               target="_blank"
                               rel="noopener noreferrer"
                               style="display:inline-block;padding:15px 27px;background:#09090b;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;text-align:center;">
                                ${escapeHtml(button.label)}
                            </a>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
        <tr>
            <td class="fallback-link"
                style="padding:0 0 25px;color:#71717a;font-size:12px;line-height:1.8;overflow-wrap:anywhere;word-break:break-word;">
                If the button does not work, copy and paste this link into your browser:
                <br>
                <a href="${escapeHtml(button.url)}"
                   style="color:#52525b;text-decoration:underline;overflow-wrap:anywhere;word-break:break-all;">
                    ${escapeHtml(button.url)}
                </a>
            </td>
        </tr>
    ` : "";

    const noteHtml = note ? `
        <tr>
            <td class="note-box"
                style="padding:16px 18px;background:#f4f4f5;border-left:3px solid #a1a1aa;color:#52525b;font-size:12px;line-height:1.8;overflow-wrap:anywhere;">
                ${escapeHtml(note)}
            </td>
        </tr>
    ` : "";

    const html = `<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="color-scheme" content="light">
    <meta name="supported-color-schemes" content="light">
    <title>${safeTitle}</title>

    <style>
        body {
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
            background-color: #f4f4f5;
            -webkit-text-size-adjust: 100%;
            -ms-text-size-adjust: 100%;
        }

        table {
            border-spacing: 0;
        }

        img {
            border: 0;
            display: block;
        }

        @media only screen and (max-width: 600px) {
            .outer-wrapper {
                padding: 16px 8px !important;
            }

            .email-container {
                width: 100% !important;
                max-width: 100% !important;
            }

            .email-header {
                padding: 20px 18px !important;
            }

            .brand-name {
                font-size: 19px !important;
            }

            .brand-tagline {
                display: none !important;
            }

            .email-content {
                padding: 28px 20px !important;
            }

            .email-title {
                font-size: 23px !important;
                line-height: 1.35 !important;
                letter-spacing: -0.4px !important;
            }

            .email-intro,
            .paragraph {
                font-size: 14px !important;
                line-height: 1.75 !important;
            }

            .otp-code {
                font-size: 27px !important;
                letter-spacing: 5px !important;
                padding-bottom: 20px !important;
            }

            .detail-label,
            .detail-value {
                display: block !important;
                width: auto !important;
                box-sizing: border-box !important;
                padding: 10px 12px !important;
                text-align: left !important;
            }

            .detail-label {
                padding-bottom: 3px !important;
                border-bottom: 0 !important;
            }

            .detail-value {
                padding-top: 3px !important;
            }

            .action-button {
                display: block !important;
                box-sizing: border-box !important;
                width: 100% !important;
                padding: 16px 18px !important;
            }

            .button-table {
                width: 100% !important;
            }

            .fallback-link {
                font-size: 11px !important;
            }

            .note-box {
                padding: 14px !important;
            }

            .email-footer {
                padding: 22px 18px !important;
            }

            .footer-description {
                font-size: 10px !important;
            }
        }

        @media only screen and (max-width: 360px) {
            .email-content {
                padding: 24px 15px !important;
            }

            .email-title {
                font-size: 21px !important;
            }

            .otp-code {
                font-size: 23px !important;
                letter-spacing: 4px !important;
            }
        }
    </style>
</head>

<body style="margin:0;padding:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;color:#18181b;">

    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
        ${safePreheader}
    </div>

    <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
        style="width:100%;background:#f4f4f5;">

        <tr>
            <td align="center" class="outer-wrapper" style="padding:35px 12px;">

                <table role="presentation" width="600" cellspacing="0" cellpadding="0"
                    class="email-container"
                    style="width:100%;max-width:600px;border-collapse:collapse;">

                    <!-- HEADER -->
                    <tr>
                        <td class="email-header"
                            style="padding:25px 30px;background:#09090b;">
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                                <tr>
                                    <td style="vertical-align:middle;">
                                        <span style="display:inline-block;width:35px;height:35px;line-height:35px;text-align:center;background:#ffffff;color:#09090b;font-size:20px;font-weight:900;vertical-align:middle;">
                                            C
                                        </span>

                                        <span class="brand-name"
                                            style="padding-left:10px;color:#ffffff;font-size:20px;font-weight:800;vertical-align:middle;letter-spacing:-0.5px;">
                                            CodeFolio
                                        </span>
                                    </td>

                                    <td align="right" class="brand-tagline"
                                        style="color:#a1a1aa;font-size:9px;font-weight:700;letter-spacing:1.5px;vertical-align:middle;">
                                        DEVELOPER PLATFORM
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- MAIN CONTENT -->
                    <tr>
                        <td class="email-content"
                            style="padding:38px 34px 34px;background:#ffffff;">

                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0">

                                <tr>
                                    <td style="padding:0 0 13px;color:#71717a;font-size:10px;font-weight:800;letter-spacing:2px;">
                                        ${safeEyebrow}
                                    </td>
                                </tr>

                                <tr>
                                    <td class="email-title"
                                        style="padding:0 0 17px;color:#09090b;font-size:27px;font-weight:800;line-height:1.3;letter-spacing:-0.7px;overflow-wrap:anywhere;">
                                        ${safeTitle}
                                    </td>
                                </tr>

                                ${safeIntro ? `
                                    <tr>
                                        <td class="email-intro"
                                            style="padding:0 0 19px;color:#52525b;font-size:15px;line-height:1.8;overflow-wrap:anywhere;">
                                            ${safeIntro}
                                        </td>
                                    </tr>
                                ` : ""}

                                ${paragraphHtml}
                                ${otpHtml}
                                ${detailsHtml}
                                ${buttonHtml}
                                ${noteHtml}

                            </table>
                        </td>
                    </tr>

                    <!-- FOOTER -->
                    <tr>
                        <td class="email-footer"
                            style="padding:25px;background:#09090b;text-align:center;">

                            <div style="color:#ffffff;font-size:14px;font-weight:800;letter-spacing:0.2px;">
                                Build. Showcase. Grow.
                            </div>

                            <div class="footer-description"
                                style="padding-top:9px;color:#a1a1aa;font-size:11px;line-height:1.8;">
                                Create your developer identity with CodeFolio.
                                <br>
                                This is an automated email. Please do not reply unless instructed.
                            </div>

                            <div style="padding-top:15px;color:#71717a;font-size:10px;">
                                &copy; ${new Date().getFullYear()} CodeFolio. All rights reserved.
                            </div>

                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>
</body>
</html>`;

    const textParts = [
        "CodeFolio",
        "Build. Showcase. Grow.",
        "",
        title,
        intro,
        ...paragraphs,
        ...details.map((item) => `${item.label}: ${item.value}`),
        button?.url ? `${button.label}: ${button.url}` : "",
        note,
        "",
        `© ${new Date().getFullYear()} CodeFolio. All rights reserved.`
    ].filter(Boolean);

    return {
        html,
        text: textParts.join("\n\n")
    };
};

module.exports = { createBrandedEmail };
