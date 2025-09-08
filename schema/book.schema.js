const { Schema, model } = require("mongoose");

const CommentSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true, _id: false }
);

const BookSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    period: {
      type: String,
      required: true,
    },
    pages: {
      type: Number,
      required: true,
      min: [3, "Kamida 3 bet bo‘lishi kerak"],
      max: 1000,
    },
    publishedYear: {
      type: Number,
      required: true,
    },
    genre: {
      type: String,
      required: true,
    },
    publishedHome: {
      type: String,
      required: true,
    },
    desc: {
      type: String,
      required: true,
    },
    authorId: {
      type: Schema.Types.ObjectId,
      ref: "Author",
      required: true,
    },
    comments: [CommentSchema], 
  },
  {
    versionKey: false,
    timestamps: true,
  }
);

module.exports = model("Book", BookSchema);
