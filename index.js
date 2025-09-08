

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db.config");

// Routerlarni import qilish
const AuthorRouter = require("./router/author.routes");
const BookRouter = require("./router/book.routes");
const AuthRouter = require("./router/auth.routes");


const errorMiddleware = require("./middleware/error.middleware");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware'lar
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Ma'lumotlar bazasiga ulanishni chaqirish
connectDB();

// Routerlarni ulanish
app.use("/auth", AuthRouter);
app.use("/authors", AuthorRouter);
app.use("/books", BookRouter);

app.use(errorMiddleware);

// Serverni ishga tushirish
app.listen(PORT, () => {
    console.log(` Server is running on port ${PORT}`);
});


connectDB();


app.use("/api/auth", AuthRouter);   
app.use("/api/authors", AuthorRouter); 
app.use("/api/books", BookRouter);     


app.use(errorMiddleware);


app.listen(PORT, () => {
  console.log(` Server is running on http://localhost:${PORT}`);
});
