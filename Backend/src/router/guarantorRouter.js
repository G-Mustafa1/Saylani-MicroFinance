const express = require('express');
const guarantorRouter = express.Router();
const { Guarantor } = require('../models/Guarantor');
const { Loan } = require('../models/Loan');
const { userAuth } = require('../middleware/middleware')

guarantorRouter.post("/createGuarantor", userAuth, async (req, res) => {
    try {
        const { loan_id, guarantor1, guarantor2 } = req.body;

        if (!loan_id) return res.status(400).json({ error: "Loan ID is required" });

        // Check if loan exists
        const loan = await Loan.findById(loan_id);
        if (!loan) return res.status(404).json({ error: "Loan not found" });

        // Check if logged-in user owns this loan
        if (loan.user_id.toString() !== req.user._id.toString()) {
            return res.status(403).json({ error: "You are not authorized to add guarantors to this loan" });
        }

        if (!guarantor1 || !guarantor2) return res.status(400).json({ error: "Both guarantors are required" });

        const newGuarantor = new Guarantor({
            loan_id,
            guarantor1,
            guarantor2
        });

        await newGuarantor.save();

        res.status(200).json({
            message: "Guarantors Created Successfully",
            guarantor: newGuarantor
        });

    } catch (error) {
        console.error("Error creating guarantors:", error.message);
        res.status(500).json({ error: error.message });
    }
})

module.exports = {
    guarantorRouter
}
