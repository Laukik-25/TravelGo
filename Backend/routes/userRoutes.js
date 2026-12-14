
const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../db");

const router = express.Router();

// REGISTER USER
router.post("/register", async (req, res) => {

    const { fullName, email, phone, password } = req.body;

    // Check required fields
    if (!fullName || !email || !phone || !password) {
        return res.status(400).json({
            success: false,
            message: "Please fill in all fields."
        });
    }

    if (!/^\d{10}$/.test(phone)) {
        return res.status(400).json({
            success: false,
            message: "Enter a valid 10-digit phone number."
        });
    }

    if (password.length < 6) {
        return res.status(400).json({
            success: false,
            message: "Password must contain at least 6 characters."
        });
    }

    try {

        // Check whether email already exists
        const [existingUsers] = await db.query(
            "SELECT id FROM users WHERE email = ?",
            [email]
        );

        if (existingUsers.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered."
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Save user in MySQL
        const [result] = await db.query(
            `INSERT INTO users
            (full_name, email, phone, password)
            VALUES (?, ?, ?, ?)`,
            [fullName, email, phone, hashedPassword]
        );

        res.status(201).json({
            success: true,
            message: "Registration successful!",
            userId: result.insertId
        });

    } catch (error) {

        console.error("Registration Error:", error);

        res.status(500).json({
            success: false,
            message: "Registration failed."
        });

    }

});

module.exports = router;
