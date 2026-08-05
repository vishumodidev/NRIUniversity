const studentService = require("../services/student.services");


const getAllStudents = async (req, res) => {
    const students = await studentService.getAllStudents();
    res.json(students);
}
const getStudentById = async (req, res) => {
    const student = await studentService.getStudentById(req.params.id);
    res.json(student);
}
const createStudent = async (req, res) => {
    const student = await studentService.createStudent(req.body);
    res.json(student);
}
const updateStudent = async (req, res) => {
    const student = await studentService.updateStudent(req.params.id, req.body);
    res.json(student);
}
const deleteStudent = async (req, res) => {
    const student = await studentService.deleteStudent(req.params.id);
    res.json(student);
}

module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
}