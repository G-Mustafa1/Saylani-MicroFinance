const express = require('express');
const appointmentRouter = express.Router();
const { Appointment } = require('../models/Appointment');
const { Loan } = require('../models/Loan');
const { User } = require('../models/User');
const { userAuth } = require('../middleware/middleware')

appointmentRouter.post("/createAppointment", userAuth, async (req, res) => {
    try {
        const { loanId, date, time, office, token } = req.body;

        if (!loanId) return res.status(400).json({ error: "Loan ID is required" });
        if (!date) return res.status(400).json({ error: "Date is required" });
        if (!time) return res.status(400).json({ error: "Time is required" });
        if (!office) return res.status(400).json({ error: "Office is required" });

        // Check if loan exists
        const loan = await Loan.findById(loanId);
        if (!loan) return res.status(404).json({ error: "Loan not found" });

        // Check if logged-in user owns this loan
        if (loan.user_id.toString() !== req.user._id.toString()) {
            return res.status(403).json({ error: "You are not authorized to add guarantors to this loan" });
        }


        const newAppointment = new Appointment({
            userId: req.user._id,
            loanId,
            date,
            time,
            office,
            token
        });

        await newAppointment.save();
        res.status(200).json({
            message: "Appointment Created Successfully",
            appointment: newAppointment
        });
    } catch (error) {
        console.error('Error during appointment creation:', error.message);
        res.status(500).json({ error: error.message });
    }
})


// 2️⃣ Get Appointment Slip for Logged-in User
appointmentRouter.get("/slip", userAuth, async (req, res) => {
    try {
        const slip = await Appointment.findOne({ userId: req.user._id })
            .populate("loanId", "category subcategory amount period status")
            .populate("userId", "name email cnic");

        if (!slip) return res.status(404).json({ message: "No appointment slip found for this user" });

        res.status(200).json(slip);

    } catch (error) {
        console.error("Error fetching appointment slip:", error.message);
        res.status(500).json({ error: error.message });
    }
});

// 3️⃣ Get All Appointments (Admin)
appointmentRouter.get("/", userAuth, async (req, res) => {
    try {
        // Check if user is admin
        if (req.user.role !== "admin") return res.status(403).json({ error: "Access denied" });

        const appointments = await Appointment.find()
            .populate("loanId", "category subcategory amount period status")
            .populate("userId", "name email cnic");

        res.status(200).json({
            message: "Appointments fetched successfully",
            appointments
        });

    } catch (error) {
        console.error("Error fetching appointments:", error.message);
        res.status(500).json({ error: error.message });
    }
});

module.exports = {
    appointmentRouter
}