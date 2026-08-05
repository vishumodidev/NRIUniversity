const express = require('express');
const studentController = require("../controller/student.controller");
const router = express.Router();
console.log("Reached")

router.get("/", studentController.getAllStudents);
router.get("/:id", studentController.getStudentById);
router.post("/", studentController.createStudent);
router.put("/:id", studentController.updateStudent);
router.delete("/:id", studentController.deleteStudent);



module.exports = router;
