require('dotenv').config();
const express = require('express');
const cors = require('cors');

const { connectDB } = require('./config/db');
const authRoutes = require('./routes/auth.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const bookRoutes = require('./routes/book.routes');

const app = express();

// Enable CORS
app.use(cors());

// Connect to database
connectDB();


app.use(express.json());
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Authentication API Running Successfully"
    })
})

app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/books", bookRoutes);

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})