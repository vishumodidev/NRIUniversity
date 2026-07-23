const express = require("express");
const validateStudent = require("../validations/student.validation");
const studentController = require("../controllers/student.controller");
const router = express.Router();

console.log("Reached Router")
// GET list
router.get("/", studentController.getAllStudents)

// POST create
router.post("/", validateStudent, studentController.createStudent)
router.post("/create", validateStudent, studentController.createStudent)

// GET by ID
router.get("/:id", studentController.getByStudentId)
router.get("/getById/:id", studentController.getByStudentId)

// PUT update
router.put("/:id", studentController.updateStudent)
router.put("/updateStud/:id", studentController.updateStudent)

// DELETE
router.delete("/:id", studentController.deleteStudent)
router.delete("/deleteStud/:id", studentController.deleteStudent)


module.exports = router;