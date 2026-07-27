const express = require("express");

const route = express.Router();

const studentController = require("../controller/student.controller");
console.log("Reaching the Route")

route.get("/", studentController.getStudents);
route.post("/", studentController.createStudent);

module.exports = route;