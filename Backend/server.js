
const express = require("express");
const cors = require("cors");
const db = require("./db");
const userRoutes = require("./routes/userRoutes");
const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/users", userRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to TravelGo Backend!");
});

// Test API
app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "TravelGo API is working!"
    });
});

// ==================================
// GET: Fetch all bookings from MySQL
// ==================================

app.get("/api/bookings", async (req, res) => {
    try {
        const [bookings] = await db.query(`
            SELECT
                id,
                full_name AS fullName,
                email,
                phone,
                package_name AS packageName,
                booking_date AS bookingDate,
                travelers,
                status,
                created_at AS createdAt
            FROM bookings
            ORDER BY id DESC
        `);

        res.json({
            success: true,
            bookings: bookings
        });

    } catch (error) {
        console.error("Fetch Booking Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch bookings."
        });
    }
});

// ==================================
// POST: Save booking into MySQL
// ==================================

app.post("/api/bookings", async (req, res) => {

    const {
        fullName,
        email,
        phone,
        packageName,
        bookingDate,
        travelers
    } = req.body;

    if (
        !fullName ||
        !email ||
        !phone ||
        !packageName ||
        !bookingDate ||
        !Number.isInteger(Number(travelers)) ||
        Number(travelers) < 1
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide valid booking details."
        });
    }

    try {

        const sql = `
            INSERT INTO bookings
            (full_name, email, phone, package_name, booking_date, travelers)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        const values = [
            fullName,
            email,
            phone,
            packageName,
            bookingDate,
            Number(travelers)
        ];

        const [result] = await db.query(sql, values);

        res.status(201).json({
            success: true,
            message: "Booking saved successfully in MySQL!",
            bookingId: result.insertId
        });

    } catch (error) {

        console.error("Save Booking Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to save booking."
        });

    }
});

// ==================================
// Start Server
// ==================================

app.listen(PORT, () => {
    console.log(`TravelGo server running at http://localhost:${PORT}`);
});
