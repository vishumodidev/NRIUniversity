const { pool } = require('../config/db');

exports.createBook = async (title, author, isbn, published_year, available_copies) => {
    const query = `INSERT INTO books (title, author, isbn, published_year, available_copies) VALUES (?, ?, ?, ?, ?)`;
    const [result] = await pool.execute(query, [title, author, isbn, published_year, available_copies !== undefined ? available_copies : 1]);
    return { id: result.insertId, title, author, isbn, published_year, available_copies: available_copies !== undefined ? available_copies : 1 };
};

exports.getAllBooks = async () => {
    const [rows] = await pool.execute(`SELECT * FROM books ORDER BY id DESC`);
    return rows;
};

exports.getBookById = async (id) => {
    const [rows] = await pool.execute(`SELECT * FROM books WHERE id = ?`, [id]);
    return rows[0] || null;
};

exports.updateBook = async (id, title, author, isbn, published_year, available_copies) => {
    const query = `UPDATE books SET title = ?, author = ?, isbn = ?, published_year = ?, available_copies = ? WHERE id = ?`;
    const [result] = await pool.execute(query, [title, author, isbn, published_year, available_copies, id]);
    return result.affectedRows > 0;
};

exports.deleteBook = async (id) => {
    const [result] = await pool.execute(`DELETE FROM books WHERE id = ?`, [id]);
    return result.affectedRows > 0;
};
