const BookSchema = require("../schema/book.schema");
const path = require("path");


const searchBooks = async (req, res) => {
  try {
    const search = req.query.title || "";
    const books = await BookSchema.find({
      title: { $regex: search, $options: "i" },
    }).populate("authorId", "name");
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: "Xatolik yuz berdi", error: error.message });
  }
};


const getAllBooks = async (req, res) => {
  try {
    const books = await BookSchema.find().populate("authorId", "name");
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: "Xatolik yuz berdi", error: error.message });
  }
};


const addBook = async (req, res) => {
  try {
    const {
      title,
      authorId,
      period,
      pages,
      publishedYear,
      genre,
      publishedHome,
      desc,
    } = req.body;

    let fileUrl = null;
    if (req.file) {
      fileUrl = `/uploads/${req.file.filename}`;
    }

    const newBook = await BookSchema.create({
      title,
      authorId,
      period,
      pages,
      publishedYear,
      genre,
      publishedHome,
      desc,
      file: fileUrl,
    });

    res.status(201).json({
      message: "Kitob muvaffaqiyatli qo‘shildi",
      book: newBook,
    });
  } catch (error) {
    res.status(400).json({ message: "Xatolik yuz berdi", error: error.message });
  }
};

const getOneBook = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await BookSchema.findById(id).populate("authorId", "name");

    if (!book) {
      return res.status(404).json({ message: "Kitob topilmadi" });
    }

    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ message: "Xatolik yuz berdi", error: error.message });
  }
};


const updateBook = async (req, res) => {
  try {
    const { id } = req.params;

    let updateData = { ...req.body };
    if (req.file) {
      updateData.file = `/uploads/${req.file.filename}`;
    }

    const updatedBook = await BookSchema.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!updatedBook) {
      return res.status(404).json({ message: "Kitob topilmadi" });
    }

    res.status(200).json({
      message: "Kitob yangilandi",
      book: updatedBook,
    });
  } catch (error) {
    res.status(400).json({ message: "Xatolik yuz berdi", error: error.message });
  }
};


const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedBook = await BookSchema.findByIdAndDelete(id);

    if (!deletedBook) {
      return res.status(404).json({ message: "Kitob topilmadi" });
    }

    res.status(200).json({
      message: "Kitob o‘chirildi",
    });
  } catch (error) {
    res.status(500).json({ message: "Xatolik yuz berdi", error: error.message });
  }
};


const addCommentToBook = async (req, res) => {
  try {
    const { bookId } = req.params;
    const { comment } = req.body;

    const book = await BookSchema.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: "Kitob topilmadi" });
    }

    if (!book.comments) {
      book.comments = [];
    }

    book.comments.push({ text: comment, date: new Date() });
    await book.save();

    res.status(201).json({ message: "Komment qo‘shildi", book });
  } catch (error) {
    res.status(500).json({ message: "Xatolik yuz berdi", error: error.message });
  }
};
module.exports = {
  getAllBooks,
  addBook,
  getOneBook,
  updateBook,
  deleteBook,
  searchBooks,
  addCommentToBook,
};
