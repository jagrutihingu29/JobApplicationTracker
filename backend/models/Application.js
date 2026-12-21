const mongoose = require("mongoose");

// Application Schema
const applicationSchema = new mongoose.Schema({
    company: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["Applied", "Interview", "Selected", "Rejected"],
        default: "Applied"
    }
});

const Application = mongoose.model("Application", applicationSchema);

module.exports = Application;