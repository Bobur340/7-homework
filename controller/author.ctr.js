const AuthorSchema = require("../schema/author.schema");

const searchAuthors = async (req, res) => {
    try {
        const search = req.query.name;
        const authors = await AuthorSchema.find({ 
            full_name: { $regex: search, $options: "i" } });
        res.status(200).json(authors);
    } catch (error) {
        console.log(error.message);
    }
}
const getAllAuthors = async (req, res) => {
    try {
        const authors = await AuthorSchema.find();
        res.status(200).json(authors);
    } catch (error) {
        console.log(error.message);
    }
}

const addAuthor = async (req, res) => {
    try {
        const { full_name, date_of_birth, date_of_death, creativity, bio, photo } = req.body

        await AuthorSchema.create({
            full_name, date_of_birth, date_of_death, creativity, bio, photo
        })
        res.status(201).json({
            message: "Added new author"
        })
    } catch (error) {
        console.log(error.message);
    }
}

const getOneAuthor = async (req, res) => {
    try {
    const { full_name } = req.params
    const author = await AuthorSchema.findByfullName(full_name)
    res.status(200).json(author)

    } catch (error) {
        console.log(error.message);
    }
}


const updateAuthor = async (req, res) => {
    try {
        const { id } = req.params
        const { full_name, date_of_birth, date_of_death, creativity, bio, photo } = req.body
        await AuthorSchema.findByIdAndUpdate(id, {
            full_name, date_of_birth, date_of_death, creativity, bio, photo,period, phone_number
        })
        res.status(200).json({
            message: "Author updated"
        })
    } catch (error) {
        console.log(error.message);
    }
}

const deleteAuthor = async (req, res) => {
    try {
        const { id } = req.params
        await AuthorSchema.findByIdAndDelete(id)
        res.status(200).json({
            message: "Author deleted"
        })
    } catch (error) {
        console.log(error.message);
    }
}

module.exports = {
    getAllAuthors,
    getOneAuthor,
    addAuthor,
    updateAuthor,
    deleteAuthor,
    searchAuthors,
}
const UserSchema = require("../schema/user.schema");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

// Ro‘yxatdan o‘tish
const register = async (req, res) => {
  try {
    const { username, password, role } = req.body;

    // foydalanuvchi yaratish
    const user = await UserSchema.create({ username, password, role });

    res.status(201).json({
      message: "Foydalanuvchi ro‘yxatdan o‘tdi",
      user,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Login qilish
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await UserSchema.findOne({ username });
    if (!user) return res.status(404).json({ message: "Foydalanuvchi topilmadi" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Parol noto‘g‘ri" });

    // token yaratish
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ message: "Login muvaffaqiyatli", token });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { register, login };
