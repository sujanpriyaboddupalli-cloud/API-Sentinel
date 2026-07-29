const Api = require("../models/Api");

// Get all APIs
const getApis = async (req, res) => {
    try {
        const apis = await Api.find();
        res.json(apis);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Add new API
const createApi = async (req, res) => {
    try {
        const api = new Api(req.body);
        const savedApi = await api.save();

        res.status(201).json(savedApi);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};
// Delete API
const deleteApi = async (req, res) => {
    try {
        const api = await Api.findByIdAndDelete(req.params.id);

        if (!api) {
            return res.status(404).json({
                message: "API not found"
            });
        }

        res.json({
            message: "API deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
// Update API
const updateApi = async (req, res) => {
    try {
        const updatedApi = await Api.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updatedApi) {
            return res.status(404).json({
                message: "API not found"
            });
        }

        res.json(updatedApi);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getApis,
    createApi,
    deleteApi,
    updateApi
};