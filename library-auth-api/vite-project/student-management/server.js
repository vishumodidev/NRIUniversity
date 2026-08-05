require("dotenv").config();

const express = require('express');
const cors = require('cors');
require("./config/db");
const app = express();

const PORT = process.env.PORT || 3000
const students = require("./routes/student.routes")

app.use(express.json());
app.use(cors());

app.use("/students", students);
app.get("/", (req, res) => {
    res.json({ message: "Welcome to student management" });
});
app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});