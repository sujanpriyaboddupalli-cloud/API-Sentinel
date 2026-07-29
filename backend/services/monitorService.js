const axios = require("axios");

const checkApiStatus = async (url) => {
    const startTime = Date.now();

    try {
        const response = await axios.get(url);

        const responseTime = Date.now() - startTime;

        return {
            status: response.status === 200 ? "Active" : "Inactive",
            responseTime: responseTime,
            error: null
        };

    } catch (error) {
        return {
            status: "Down",
            responseTime: 0,
            error: error.message
        };
    }
};

module.exports = checkApiStatus;
