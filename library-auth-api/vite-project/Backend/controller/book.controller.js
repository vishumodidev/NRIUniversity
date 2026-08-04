const bookService = require('../service/book.service');

exports.createBook = async (req, res) => {
    try {
        const { title, author, isbn, published_year, available_copies } = req.body;

        if (!title || !author || !isbn) {
            return res.status(400).json({ message: "Please provide title, author, and isbn" });
        }

        const book = await bookService.createBook(title, author, isbn, published_year, available_copies);
        res.status(201).json({ message: "Book created successfully", book });
    } catch (error) {
        console.error("Create book error:", error);
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ message: "A book with this ISBN already exists" });
        }
        res.status(500).json({ message: "Failed to create book", error: error.message });
    }
};

exports.getAllBooks = async (req, res) => {
    try {
        const books = await bookService.getAllBooks();
        res.status(200).json(books);
    } catch (error) {
        console.error("Get all books error:", error);
        res.status(500).json({ message: "Failed to retrieve books", error: error.message });
    }
};

exports.getBookById = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await bookService.getBookById(id);
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }
        res.status(200).json(book);
    } catch (error) {
        console.error("Get book by id error:", error);
        res.status(500).json({ message: "Failed to retrieve book", error: error.message });
    }
};

exports.updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, author, isbn, published_year, available_copies } = req.body;

        if (!title || !author || !isbn) {
            return res.status(400).json({ message: "Please provide title, author, and isbn" });
        }

        const success = await bookService.updateBook(id, title, author, isbn, published_year, available_copies);
        if (!success) {
            return res.status(404).json({ message: "Book not found or no changes made" });
        }
        res.status(200).json({ message: "Book updated successfully" });
    } catch (error) {
        console.error("Update book error:", error);
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ message: "A book with this ISBN already exists" });
        }
        res.status(500).json({ message: "Failed to update book", error: error.message });
    }
};

exports.deleteBook = async (req, res) => {
    try {
        const { id } = req.params;
        const success = await bookService.deleteBook(id);
        if (!success) {
            return res.status(404).json({ message: "Book not found" });
        }
        res.status(200).json({ message: "Book deleted successfully" });
    } catch (error) {
        console.error("Delete book error:", error);
        res.status(500).json({ message: "Failed to delete book", error: error.message });
    }
};
