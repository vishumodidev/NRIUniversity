const db = require("../config/db")


const getAllStudents = async () => {
    const [rows] = await db.query("SELECT * FROM students")
    return rows;
}
const getStudentById = async (id) => {
    const [rows] = await db.query("SELECT * FROM students WHERE id = ?", [id])
    return rows[0];
}
const createStudent = async (student) => {
    const [rows] = await db.query("INSERT INTO students SET ?", student)
    return rows;
}
const updateStudent = async (id, student) => {
    const [rows] = await db.query("UPDATE students SET ? WHERE id = ?", [student, id])
    return rows;
}
const deleteStudent = async (id) => {
    const [rows] = await db.query("DELETE FROM students WHERE id = ?", [id])
    return rows;
}

module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
}