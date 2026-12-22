
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Application = require("./models/Application");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(
    process.env.MONGODB_URI ||
    "mongodb://127.0.0.1:27017/JobApplicationTracker"
)
.then(() => {
    console.log("MongoDB Connected Successfully!");
})
.catch((error) => {
    console.log("MongoDB Connection Error:", error);
});

// Test Route
app.get("/", (req, res) => {
    res.send("Job Application Tracker Backend is Running!");
});

// GET: Fetch all applications
app.get("/api/applications", async (req, res) => {
    try {
        const applications = await Application.find();
        res.status(200).json(applications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST: Add application
app.post("/api/applications", async (req, res) => {
    try {
        const application = new Application(req.body);
        const savedApplication = await application.save();
        res.status(201).json(savedApplication);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// PUT: Update application
app.put("/api/applications/:id", async (req, res) => {
    try {
        const updatedApplication =
            await Application.findByIdAndUpdate(
                req.params.id,
                req.body,
                { returnDocument: "after", runValidators: true }
            );

        if (!updatedApplication) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json(updatedApplication);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE: Delete application
app.delete("/api/applications/:id", async (req, res) => {
    try {
        const deletedApplication =
            await Application.findByIdAndDelete(req.params.id);

        if (!deletedApplication) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});