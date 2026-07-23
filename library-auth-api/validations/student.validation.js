const validateStudent = (req, res, next) => {

    const { name, email, mobile } = req.body;

    if (!name || name.trim() === "") {
        return res.status(400).json({ success: false, message: "Name is required" })
    }
    if (!email || email.trim() === "") {
        return res.status(400).json({ success: false, message: "Email is required" })
    }
    if (!mobile || mobile.trim() === "") {
        return res.status(400).json({ success: false, message: "Mobile is required" })
    }

    next();
}
module.exports = validateStudent;