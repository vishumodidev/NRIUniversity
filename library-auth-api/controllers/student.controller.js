const Student = require("../model/student.model")

exports.getAllStudents = async (req, res,) => {

    try {
        const students = await Student.find()
        res.status(200).json({ success: true, data: students })
    } catch (error) {
        res.status(400).json({ success: false, message: "error" })
    }
}


//getbyStudentsId

exports.getByStudentId = async (req, res) => {
    try {
        const id = req.params.id;

        const data = await Student.findById(id);
        if (!data) return res.status(404).json({ success: false, message: "No data Found" })
        res.status(200).json({ success: true, data: data })

    } catch (error) {
        res.status(500).json({ success: false, message: "error" + error.message })
    }
}
// create student

exports.createStudent = async (req, res) => {
    try {
        const newstud = req.body;
        const student = new Student(newstud)
        await student.save()
        res.status(200).json({ success: true, data: student })

    } catch (error) {
        res.status(500).json({ success: false, message: "error" + error.message })

    }
}

//Put


exports.updateStudent = async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;
        const student = await Student.findByIdAndUpdate(id, data, { new: true });
        res.status(200).json({ success: true, data: student })
    } catch (error) {
        res.status(500).json({ success: false, message: "error" + error.message })
    }
}
//Delete


exports.deleteStudent = async (req, res) => {
    try {
        const id = req.params.id;
        const student = await Student.findByIdAndDelete(id);
        res.status(200).json({ success: true, data: student })
    } catch (error) {
        res.status(500).json({ success: false, message: "error" + error.message })
    }
}