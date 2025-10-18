const express = require('express');
const authRouter = express.Router();
const brypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models/User');
const validator = require('validator');

authRouter.post('/signup', async (req, res) => {
    try {
        const { name, email, cnic, password } = req.body;

        if (!name) {
            throw new Error('Name is required');
        }
        if (!cnic) {
            throw new Error('CNIC is required');
        }
        if (!validator.isEmail(email)) {
            throw new Error('Email is invalid');
        }
        if (!validator.isStrongPassword(password)) {
            throw new Error("Use Strong Password");
        }
        const hashedPassword = await brypt.hash(password, Number(process.env.HASH_PASS));

        const newUser = new User({
            name,
            email,
            cnic,
            password: hashedPassword
        });

        await newUser.save();

        const token = jwt.sign({ id: newUser._id }, process.env.SECRET_KEY, { expiresIn: '7d' });

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: 'none',
            maxAge: 1000 * 60 * 60 * 24 * 7
        })

        res.status(201).json({
            message: "User Created Successfully",
        });

    } catch (error) {
        console.log("error", error);
        res.status(400).json({
            message: error.message
        });
    }
})

authRouter.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            throw new Error('User not found Signup first');
        }

        const isPasswordMatch = await brypt.compare(password, user.password);
        if (!isPasswordMatch) {
            throw new Error('Invalid Credentials');
        }

        const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, { expiresIn: '7d' });

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: 'none',
            maxAge: 1000 * 60 * 60 * 24 * 7
        })

        res.status(200).json({
            message: "User Logged In Successfully",
            user
        });

    } catch (error) {
        console.error('Error during login:', error.message);
        res.status(500).json({ error: 'Error during login', message: error.message });
    }
})

authRouter.post("/logout", async (req, res) => {
    try {
        res.clearCookie("token");
        res.status(200).json({ message: "User Logged Out Successfully" });
    } catch (error) {
        console.error('Error during logout:', error.message);
        res.status(500).json({ error: 'Error during logout', message: error.message });
    }
})

module.exports = {
    authRouter
}