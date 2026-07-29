const nodemailer = require("nodemailer");

const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASS,
    ALERT_EMAIL_FROM,
    ALERT_EMAIL_TO,
} = process.env;

let transporter = null;
let warnedMissingConfig = false;

/**
 * Lazily builds (and caches) the Nodemailer transporter from env vars.
 * Returns null if SMTP isn't configured yet, so callers can skip
 * sending instead of crashing.
 */
const getTransporter = () => {
    if (transporter) return transporter;

    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !ALERT_EMAIL_TO) {
        if (!warnedMissingConfig) {
            console.warn(
                "⚠️  Email alerts are not configured. Add SMTP_HOST, SMTP_PORT, SMTP_USER, " +
                    "SMTP_PASS, ALERT_EMAIL_FROM and ALERT_EMAIL_TO to your .env to enable them."
            );
            warnedMissingConfig = true;
        }
        return null;
    }

    transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port: Number(SMTP_PORT),
        secure: SMTP_SECURE === "true", // true for port 465, false for 587/25
        auth: {
            user: SMTP_USER,
            pass: SMTP_PASS,
        },
    });

    return transporter;
};

const formatTime = (date) =>
    new Date(date).toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "medium",
    });

const buildEmailHtml = ({ api, result, kind }) => {
    const isDown = kind === "down";
    const accentColor = isDown ? "#EF4444" : "#22C55E";
    const heading = isDown ? "🔴 API Down Alert" : "🟢 API Recovered";
    const statusLabel = isDown ? "DOWN" : "UP (Recovered)";

    return `
    <div style="font-family: Arial, sans-serif; background:#0F172A; padding:32px; color:#F8FAFC;">
      <div style="max-width:520px; margin:0 auto; background:#1E293B; border-radius:12px; overflow:hidden; border:1px solid #334155;">
        <div style="background:${accentColor}; padding:16px 24px;">
          <h2 style="margin:0; font-size:18px; color:#0F172A;">${heading}</h2>
        </div>
        <div style="padding:24px;">
          <table style="width:100%; border-collapse:collapse; font-size:14px;">
            <tr>
              <td style="padding:8px 0; color:#94A3B8; width:140px;">API Name</td>
              <td style="padding:8px 0; font-weight:600;">${api.name}</td>
            </tr>
            <tr>
              <td style="padding:8px 0; color:#94A3B8;">URL</td>
              <td style="padding:8px 0; word-break:break-all;">${api.url}</td>
            </tr>
            <tr>
              <td style="padding:8px 0; color:#94A3B8;">Status</td>
              <td style="padding:8px 0; font-weight:600; color:${accentColor};">${statusLabel}</td>
            </tr>
            <tr>
              <td style="padding:8px 0; color:#94A3B8;">Response Time</td>
              <td style="padding:8px 0;">${result.responseTime}ms</td>
            </tr>
            <tr>
              <td style="padding:8px 0; color:#94A3B8;">Time</td>
              <td style="padding:8px 0;">${formatTime(new Date())}</td>
            </tr>
            ${
                result.error
                    ? `<tr>
                <td style="padding:8px 0; color:#94A3B8; vertical-align:top;">Error Message</td>
                <td style="padding:8px 0; color:#F87171;">${result.error}</td>
              </tr>`
                    : ""
            }
          </table>
        </div>
        <div style="padding:16px 24px; border-top:1px solid #334155; font-size:11.5px; color:#64748B;">
          Sent automatically by API Sentinel
        </div>
      </div>
    </div>
  `;
};

/**
 * Sends an alert email. Never throws — logs and swallows any failure
 * so a bad SMTP config or transient send failure can never crash the
 * scheduler's check loop.
 */
const sendAlertEmail = async ({ api, result, kind }) => {
    const activeTransporter = getTransporter();
    if (!activeTransporter) return;

    const subjectPrefix = kind === "down" ? "🔴 DOWN" : "🟢 RECOVERED";

    try {
        await activeTransporter.sendMail({
            from: ALERT_EMAIL_FROM || SMTP_USER,
            to: ALERT_EMAIL_TO,
            subject: `[API Sentinel] ${subjectPrefix}: ${api.name}`,
            html: buildEmailHtml({ api, result, kind }),
        });
        console.log(`📧 ${kind === "down" ? "Down" : "Recovery"} alert email sent for "${api.name}"`);
    } catch (err) {
        console.error(`⚠️  Failed to send ${kind} alert email for "${api.name}":`, err.message);
    }
};

const sendDownAlert = (api, result) => sendAlertEmail({ api, result, kind: "down" });
const sendRecoveryAlert = (api, result) => sendAlertEmail({ api, result, kind: "recovery" });

module.exports = { sendDownAlert, sendRecoveryAlert };
