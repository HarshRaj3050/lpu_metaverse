const userModel = require('../models/user.model');
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken');


async function userRegister(req, res) {
    try {
        const { email, password, username } = req.body;

        if (!email || !password || !username) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const isUserExist = await userModel.findOne({
            $or: [
                { email }
            ]
        });

        if (isUserExist) {
            return res.status(409).json({ message: 'User already exists' });
        }

        const hashPass = bcrypt.hashSync(password, 10);

        const user = await userModel.create({
            username,
            email,
            password: hashPass,
            verified: true
        });

        res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                verified: user.verified
            }
        });
    } catch (error) {
        console.error("Register Error:", error);
        res.status(500).json({ message: 'Internal server error during registration', error: error.message });
    }
}

async function userLogin(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Username and password are required' });
        }

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: user?._id },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.cookie("token", token, {
            httpOnly: true,
            sameSite: "none",
            secure: true
        });
        
        res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ message: 'Internal server error during login', error: error.message });
    }
}

async function logoutUser(req, res) {
    res.clearCookie('token');
    res.status(200).json({ message: "user logged out successfully" })
}
module.exports = { userRegister, userLogin, logoutUser }