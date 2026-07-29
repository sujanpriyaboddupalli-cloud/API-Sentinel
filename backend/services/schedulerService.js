const cron = require("node-cron");
const Api = require("../models/Api");
const checkApiStatus = require("./monitorService");
const evaluateAndAlert = require("./alertService");

const startScheduler = () => {

    cron.schedule("* * * * *", async () => {

        console.log("🔍 Running API health check...");

        let apis;
        try {
            apis = await Api.find();
        } catch (error) {
            console.log("Scheduler Error:", error.message);
            return;
        }

        for (const api of apis) {
            try {
                const result = await checkApiStatus(api.url);

                evaluateAndAlert(api, result);

                api.status = result.status;
                api.responseTime = result.responseTime;
                api.lastChecked = new Date();

                await api.save();

                console.log(`${api.name} checked - ${api.status}`);
            } catch (error) {
                if (error.message && error.message.includes("No document found")) {
                    console.log(`⚠️  "${api.name}" was deleted during check — skipping.`);
                } else {
                    console.log(`⚠️  Error checking "${api.name}":`, error.message);
                }
            }
        }

    });

};

module.exports = startScheduler;
