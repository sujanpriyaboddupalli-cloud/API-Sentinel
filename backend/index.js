require("dotenv").config();
const connectDB = require("./config/database");
const express = require("express");
const cors = require("cors");
const apiRoutes = require("./routes/apiRoutes");
const authRoutes = require("./routes/authRoutes");
const startScheduler = require("./services/schedulerService");
const dashboardRoutes = require("./routes/dashboardRoutes");
const errorHandler = require("./middleware/errorHandler");
const { protect } = require("./middleware/authMiddleware");

const app = express();
app.use(cors());
app.use(express.json());
connectDB();
startScheduler();
const PORT = process.env.PORT || 5000;
app.get("/", (req, res) => {
        res.json({
    message: "Welcome to API Sentinel",
    status: "Server Running",
    project: "API Sentinel"
});
        });
app.get("/health", (req, res) => {
    res.json({
        status: "Healthy",
        uptime: "99.9%",
        version: "1.0.0"
    });
});
app.get("/about", (req, res) => {
    res.json({
        developer: "Sujan Priya",
        project: "API Sentinel",
        purpose: "API Monitoring Platform"
    });
});
app.use("/auth", authRoutes);
app.use("/api", protect, apiRoutes);
app.use("/dashboard", protect, dashboardRoutes);
app.use(errorHandler);
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
