const express = require('express');
const router = express.Router();
const { createBook, getAllBooks, getBookById, updateBook, deleteBook } = require('../controller/book.controller');
const { protect, protectAdmin } = require('../middleware/auth.middleware');

router.post("/", protect, createBook);
router.get("/", protect, getAllBooks);
router.get("/:id", protect, getBookById);
router.put("/:id", protect, updateBook);
router.delete("/:id", protect, deleteBook);

module.exports = router;
