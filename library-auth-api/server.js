const express = require("express");
require("dotenv").config();

const mongoose = require("mongoose");
const cors = require("cors");
const authRoute = require("./routes/auth.routes");
const studentRoute = require("./routes/student.routes");
const app = express();

app.use(cors());
app.use(express.json());

const mongoUri = process.env.MONGO_URI || process.env.MONGO_URL;
console.log("MONGO_URI is:", mongoUri); // Debug check

mongoose
    .connect(mongoUri)
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
        console.log(err);
    });
//route

app.use("/api/auth", authRoute)
app.use("/api/student", studentRoute)
console.log("Server created")

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
}) // restart trigger