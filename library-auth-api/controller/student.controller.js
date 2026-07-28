const studentService = require("../serveice/student.services")

exports.getStudents = async (req, res, next) => {
    console.log("Reaching the controller")
    try {
        const students = await studentService.getAllStudents();
        res.status(200).json({ message: "Successfully Fetched Students", Students: students });
    } catch (error) {
        next(error)
    }
}


exports.createStudent = async (req, res, next) => {
    try {
        const student = await studentService.createStudents(req.body);
        res.status(201).json({ message: "Successfully created", Students: student })
    } catch (error) {
        next(error)
    }
}