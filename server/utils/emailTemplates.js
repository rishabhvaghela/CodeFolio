const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({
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

    const paragraphHtml = paragraphs
        .filter(Boolean)
        .map((paragraph) => `
            <tr>
                <td style="padding:0 0 14px;color:#475569;font-size:15px;line-height:1.75;">
                    ${escapeHtml(paragraph)}
                </td>
            </tr>
        `)
        .join("");

    const detailHtml = details
        .filter((item) => item && item.label)
        .map((item) => `
            <tr>
                <td style="padding:13px 15px;border-bottom:1px solid #e8edf5;color:#64748b;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;width:125px;vertical-align:top;">
                    ${escapeHtml(item.label)}
                </td>
                <td style="padding:13px 15px;border-bottom:1px solid #e8edf5;color:#172033;font-size:14px;line-height:1.65;white-space:pre-wrap;overflow-wrap:anywhere;">
                    ${escapeHtml(item.value)}
                </td>
            </tr>
        `)
        .join("");

    const detailsHtml = details.length ? `
        <tr>
            <td style="padding:8px 0 22px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;border:1px solid #e8edf5;border-radius:12px;border-collapse:separate;border-spacing:0;overflow:hidden;">
                    ${detailHtml}
                </table>
            </td>
        </tr>
    ` : "";

    const buttonHtml = button?.url && button?.label ? `
        <tr>
            <td style="padding:8px 0 22px;">
                <a href="${escapeHtml(button.url)}" target="_blank" rel="noopener noreferrer"
                   style="display:inline-block;padding:14px 23px;border-radius:9px;background:#6657e8;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;">
                    ${escapeHtml(button.label)}
                </a>
            </td>
        </tr>
        <tr>
            <td style="padding:0 0 22px;color:#64748b;font-size:12px;line-height:1.7;overflow-wrap:anywhere;">
                If the button does not work, copy and paste this link into your browser:<br>
                <a href="${escapeHtml(button.url)}" style="color:#6657e8;text-decoration:underline;">${escapeHtml(button.url)}</a>
            </td>
        </tr>
    ` : "";

    const noteHtml = note ? `
        <tr>
            <td style="padding:15px 17px;background:#f5f6fb;border-radius:9px;color:#64748b;font-size:12px;line-height:1.7;">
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
    <title>${safeTitle}</title>
</head>
<body style="margin:0;padding:0;background:#f1f3f8;font-family:Arial,Helvetica,sans-serif;color:#172033;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${safePreheader}</div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;background:#f1f3f8;padding:34px 12px;">
        <tr>
            <td align="center">
                <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="width:100%;max-width:600px;border-collapse:separate;border-spacing:0;">
                    <tr>
                        <td style="padding:22px 28px;background:#101426;border-radius:16px 16px 0 0;">
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                                <tr>
                                    <td style="vertical-align:middle;">
                                        <span style="display:inline-block;width:34px;height:34px;line-height:34px;text-align:center;border-radius:9px;background:#6657e8;color:#ffffff;font-size:19px;font-weight:800;vertical-align:middle;">C</span>
                                        <span style="padding-left:9px;color:#ffffff;font-size:19px;font-weight:700;vertical-align:middle;letter-spacing:-.4px;">CodeFolio</span>
                                    </td>
                                    <td align="right" style="color:#aeb6d0;font-size:10px;font-weight:700;letter-spacing:.13em;vertical-align:middle;">DEVELOPER PORTFOLIO BUILDER</td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:35px 34px 30px;background:#ffffff;">
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                                <tr>
                                    <td style="padding:0 0 12px;color:#6657e8;font-size:10px;font-weight:800;letter-spacing:.15em;">${safeEyebrow}</td>
                                </tr>
                                <tr>
                                    <td style="padding:0 0 13px;color:#111827;font-size:26px;font-weight:800;line-height:1.25;letter-spacing:-.6px;">${safeTitle}</td>
                                </tr>
                                ${safeIntro ? `<tr><td style="padding:0 0 17px;color:#475569;font-size:15px;line-height:1.75;">${safeIntro}</td></tr>` : ""}
                                ${paragraphHtml}
                                ${detailsHtml}
                                ${buttonHtml}
                                ${noteHtml}
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:21px 28px;background:#101426;border-radius:0 0 16px 16px;text-align:center;">
                            <div style="color:#ffffff;font-size:13px;font-weight:700;">Build. Showcase. Grow.</div>
                            <div style="padding-top:7px;color:#aeb6d0;font-size:11px;line-height:1.6;">This email was sent by CodeFolio. Please do not reply unless the message asks you to.</div>
                            <div style="padding-top:10px;color:#78829f;font-size:10px;">&copy; ${new Date().getFullYear()} CodeFolio. All rights reserved.</div>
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

    return { html, text: textParts.join("\n\n") };
};

module.exports = { createBrandedEmail };
