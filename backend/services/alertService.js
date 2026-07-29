const { sendDownAlert, sendRecoveryAlert } = require("./emailService");

/**
 * Compares the freshly-checked result against the API's persisted
 * alert state and sends exactly one email per transition:
 *   - UP/Unknown -> DOWN  : sends a down alert, sets api.alertSent = true
 *   - DOWN -> UP          : sends a recovery alert, sets api.alertSent = false
 *   - no change            : does nothing
 *
 * Mutates `api.alertSent` in place but does NOT call api.save() -
 * the caller is expected to save the document.
 *
 * The email itself is fired without awaiting the network round trip
 * (emailService already catches its own errors internally, so this is
 * safe). This matters: awaiting a slow SMTP send here would hold the
 * document open longer between fetch and save, widening the window in
 * which a concurrent delete (from the CRUD UI) could cause a
 * DocumentNotFoundError on save(). Keeping this fast means the alert
 * state update and the save happen right after each other, same
 * timing as before this feature was added.
 */
const evaluateAndAlert = (api, result) => {
    try {
        const isDown = result.status === "Down";

        if (isDown && !api.alertSent) {
            api.alertSent = true;
            sendDownAlert(api, result).catch(() => {});
        } else if (!isDown && api.alertSent) {
            api.alertSent = false;
            sendRecoveryAlert(api, result).catch(() => {});
        }
    } catch (err) {
        console.error(`⚠️  Alert evaluation failed for "${api.name}":`, err.message);
    }
};

module.exports = evaluateAndAlert;
