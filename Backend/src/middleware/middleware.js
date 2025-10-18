const jwt = require('jsonwebtoken');
const { User } = require('../models/User');

const userAuth = async (req, res, next) => {
    try {
        const token = req.cookies?.token;
        if (!token) {
            return res.status(401).json({ message: 'Login First to Access' });
        }

        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        const {id} = decoded;
        const user = await User.findById(id);
        if (!user) {
            return res.status(401).json({ message: 'User not found' });
        }

        req.user = user;

        next();

    }catch (error) {
        console.error('Error during user authentication:', error.message);
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    userAuth
};