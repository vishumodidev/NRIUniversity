const express = require("express");
const { validateStudent } = require("../validations/student.validation");
const { studentController } = require("../controllers/student.controller");
const router = express.Router();

console.log("Reached Router")
router.get("/", studentController.getAllStudents)
router.post("/create", validateStudent, studentController.createStudent)
router.get("/getById/:id", studentController.getByStudentId);
router.put("/updateStud", studentController.updateStudent)
router.delete("/deleteStud", studentController.deleteStudent)


module.exports = router;