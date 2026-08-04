const { pool } = require('../config/db');
const bcrypt = require('bcrypt');

const jwt = require('jsonwebtoken');

exports.registerUser = async (name, email, password) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    const query = `INSERT INTO users (name, email, password) VALUES (?, ?, ?)`;
    await pool.execute(query, [name, email, hashedPassword]);
};

exports.loginUser = async (email, password) => {
    const [rows] = await pool.execute(`SELECT * FROM users WHERE email = ?`, [email]);
    if (rows.length === 0) {
        throw new Error("User not found");
    }
    const user = rows[0];
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        throw new Error("Invalid password");
    }
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1h" });
    return { user, token };
}