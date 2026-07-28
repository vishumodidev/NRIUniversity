const db = require("../config/db")

exports.getAllStudents = async () => {
    const [rows] = await db.execute(`select StudentID as StudentId, Name, Email, Departmanet as Department, Semister From students`);
    return rows;
}

exports.createStudents = async (studentData) => {
    console.log("Reached the services");
    console.log(studentData);
    
    const Name = studentData.Name ?? null;
    const Email = studentData.Email ?? null;
    const Department = studentData.Department ?? studentData.Departmanet ?? null;
    const Semister = studentData.Semister ?? studentData.Semester ?? null;

    const sql = `INSERT INTO students(Name, Email, Departmanet, Semister) VALUES(?,?,?,?)`;
    const [result] = await db.execute(sql, [Name, Email, Department, Semister]);
    return { StudentId: result.insertId, Name, Email, Department, Semister };
}