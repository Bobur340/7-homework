const User = require("../schema/user.schema");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const otpGenerator = require("otp-generator");
const transporter = require("../config/email");


const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "Barcha maydonlarni to‘ldiring" });
    }

    const exist = await User.findOne({ $or: [{ email }, { username }] });
    if (exist) {
      return res.status(400).json({ message: "Email yoki Username allaqachon mavjud" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = otpGenerator.generate(6, {
      digits: true,
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false,
    });

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      otp,
      isVerified: false,
    });

    await newUser.save();

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Email verification",
      text: `Sizning OTP kodingiz: ${otp}`,
    });

    res.status(201).json({ message: "Ro‘yxatdan o‘tildi, emailga OTP yuborildi" });
  } catch (error) {
    res.status(500).json({ message: "Xatolik", error: error.message });
  }
};

const verify = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ message: "Foydalanuvchi topilmadi" });
    if (user.otp !== otp) return res.status(400).json({ message: "OTP noto‘g‘ri" });

    user.isVerified = true;
    user.otp = null;
    await user.save();

    res.status(200).json({ message: "Email tasdiqlandi" });
  } catch (error) {
    res.status(500).json({ message: "Xatolik", error: error.message });
  }
};


const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "Foydalanuvchi topilmadi" });

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(400).json({ message: "Parol noto‘g‘ri" });

    if (!user.isVerified) {
      return res.status(403).json({ message: "Email tasdiqlanmagan" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.status(200).json({ message: "Login muvaffaqiyatli", token });
  } catch (error) {
    res.status(500).json({ message: "Xatolik", error: error.message });
  }
};

module.exports = { register, verify, login };
