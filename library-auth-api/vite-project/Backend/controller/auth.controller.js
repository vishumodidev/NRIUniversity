const authService = require('../service/auth.service');

exports.registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "Please provide name, email, and password" });
        }

        await authService.registerUser(name, email, password);
        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        console.error("Registration error:", error);
        res.status(500).json({ message: "User registration failed", error: error.message });
    }
};

exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Please provide email and password" });
        }

        const result = await authService.loginUser(email, password);
        res.status(200).json(result);
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: "User login failed", error: error.message });
    }
};