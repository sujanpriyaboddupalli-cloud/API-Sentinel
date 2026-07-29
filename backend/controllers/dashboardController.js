const Api = require("../models/Api");

const getDashboardStats = async (req, res) => {
    try {
        const totalApis = await Api.countDocuments();

        const activeApis = await Api.countDocuments({
            status: "Active"
        });

        const downApis = await Api.countDocuments({
            status: "Down"
        });

        const monitoringApis = await Api.countDocuments({
            status: "Monitoring"
        });

        res.json({
            totalApis,
            activeApis,
            downApis,
            monitoringApis
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getDashboardStats
};