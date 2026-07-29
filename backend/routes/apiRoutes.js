const express = require("express");
const router = express.Router();

const checkApiStatus = require("../services/monitorService");
const evaluateAndAlert = require("../services/alertService");
const { getApis, createApi ,deleteApi,updateApi} = require("../controllers/apiController");
const Api = require("../models/Api");
// Get all monitored APIs
router.get("/", getApis);

// Add a new API to monitor
router.post("/", createApi);

// Delete an API
router.delete("/:id", deleteApi);

// Update an API
router.put("/:id", updateApi);

router.post("/", createApi);
router.get("/check/:id", async (req, res) => {
    try {
        const api = await Api.findById(req.params.id);

        if (!api) {
            return res.status(404).json({
                message: "API not found"
            });
        }

        const result = await checkApiStatus(api.url);

        await evaluateAndAlert(api, result);

        api.status = result.status;
        api.responseTime = result.responseTime;
        api.lastChecked = new Date();

        await api.save();

        res.json({
            message: "API checked successfully",
            data: api
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
module.exports = router;
