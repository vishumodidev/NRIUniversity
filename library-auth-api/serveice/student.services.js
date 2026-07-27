const db = require("../config/db")

exports.getAllStudents = async () => {
    try {
        const [rows] = await db.execute(`select StudentId,Name,Email,Department,Semister From Students`)
        return { status: 200, message: "Students fetched successfully", data: rows };
    } catch (err) {
        console.log(err)
        return { status: 500, message: "Failed to fetch students" }
    }
}

exports.createStudents = async (studentData) => {
    try {
        const { Name, Email, Department, Semister } = studentData;
        const sql = `INSERT INTO students(Name,Email,Department,Semister) VALUES(?,?,?,?)`;
        const [rows] = await db.execute(sql, [Name, Email, Department, Semister]);
        return { status: 201, message: "Student created successfully", data: rows }
    } catch (err) {
        console.log(err)
        return { status: 500, message: "Failed to create student" }
    }
}