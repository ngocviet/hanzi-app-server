// models/Lesson.js
const mongoose = require("mongoose");

const LessonSchema = new mongoose.Schema(
  {
    title: String,
    description: String,

    level: String,

    hanziIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Hanzi",
      },
    ],

    order: Number,

    goal: {
      newWords: Number,
      reviewWords: Number,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lesson", LessonSchema);