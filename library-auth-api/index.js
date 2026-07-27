require("dotenv").config();
const express = require("express");
const db = require("./config/db");

const studentRouter = require("./route/student.route");
const errorHandler = require("./middleware/error.middleware");

const app = express();
app.use(express.json());
const PORT = parseInt(process.env.PORT, 10) || 5000;

async function startServer() {
    try {
        const connection = await db.getConnection();
        console.log("MySQL Database Connected Successfully");
        connection.release();
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Database Connection Failed:", error.message);
        process.exit(1);
    }
}

app.use("/api/student", studentRouter);
app.use(errorHandler)

startServer();