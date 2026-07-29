const mongoose = require("mongoose");

const apiSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    url: {
        type: String,
        required: true
    },

    status: {
        type: String,
        default: "Unknown"
    },

    responseTime: {
        type: Number,
        default: 0
    },

    lastChecked: {
        type: Date,
        default: Date.now
    },

    // Tracks whether a "down" alert email has already been sent for the
    // current down-streak. Persisted in MongoDB (not in memory) so it
    // survives server restarts and guarantees exactly one email per
    // outage, and exactly one recovery email when it comes back up.
    alertSent: {
        type: Boolean,
        default: false
    }
});

module.exports = mongoose.model("Api", apiSchema);
