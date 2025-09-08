const express = require("express");
const router = express.Router();
const {
    getAllBooks,
    addBook,
    getOneBook,
    updateBook,
    deleteBook,
    searchBooks,
    addCommentToBook
} = require("../controller/book.ctr");
const authMiddleware = require("../middleware/auth.js");

router.get("/books", getAllBooks);
router.post("/books", authMiddleware, addBook);
router.get("/books/:id", getOneBook);
router.put("/books/:id", authMiddleware, updateBook);
router.delete("/books/:id", authMiddleware, deleteBook);
router.post("/books/:bookId/comments", authMiddleware, addCommentToBook);

module.exports = router;