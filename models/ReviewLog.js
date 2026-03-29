// models/ReviewLog.js
const mongoose = require("mongoose");

const ReviewLogSchema = new mongoose.Schema(
  {
    userId: String,

    hanziId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hanzi",
    },

    isCorrect: Boolean,

    timeSpent: Number, // seconds
  },
  { timestamps: true }
);

module.exports = mongoose.model("ReviewLog", ReviewLogSchema);