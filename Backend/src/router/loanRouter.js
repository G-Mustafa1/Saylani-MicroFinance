const express = require('express');
const loanRouter = express.Router();
const { Loan } = require('../models/Loan');
const { User } = require('../models/User');
const { userAuth } = require('../middleware/middleware')

loanRouter.post("/createLoan", userAuth, async (req, res) => {
    try {
        const { category, subcategory, amount, period } = req.body;

        if (!category) {
            throw new Error('Category is required');
        }
        if (!subcategory) {
            throw new Error('Subcategory is required');
        }
        if (!amount) {
            throw new Error('Amount is required');
        }
        if (!period) {
            throw new Error('Period is required');
        }

        if (isNaN(amount) || isNaN(period)) {
            throw new Error('Amount and Period must be numbers');
        }

        // const user = await User.findById(user_id);
        const user = req.user;

        if (!user) {
            throw new Error('User not found');
        }

        const existingLoan = await Loan.findOne({
            user_id: user._id,
            status: { $in: ["Pending", "Approved"] }
        });

        if (existingLoan) {
            return res.status(400).json({
                error: "You already have an active loan. Complete it before applying again."
            });
        }

        const newLoan = new Loan({
            user_id: user._id, // ✅ automatically from cookie token
            category,
            subcategory,
            amount,
            period,
            status: 'Pending'
        });

        await newLoan.save();

        res.status(200).json({
            message: "Loan Created Successfully",
            loan: newLoan
        })
    } catch (error) {
        console.error('Error during loan creation:', error.message);
        res.status(500).json({ error: error.message });
    }
})

loanRouter.get("/getLoans", userAuth, async (req, res) => {
    try {
        const loans = await Loan.find({ user_id: req.user._id }).populate("user_id", "name email");
        res.status(200).json({
            message: "Loans Fetched Successfully",
            loans
        });
    } catch (error) {
        console.error('Error during loan fetching:', error.message);
        res.status(500).json({ error: error.message });
    }
})

module.exports = {
    loanRouter
}