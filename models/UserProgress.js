// models/UserProgress.js
const mongoose = require("mongoose");

const UserProgressSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },

    hanziId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hanzi",
    },

    seenCount: { type: Number, default: 0 },
    correctCount: { type: Number, default: 0 },

    mastery: { type: Number, default: 0 }, // 0 → 1

    lastReviewedAt: Date,
    nextReviewAt: Date,

    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "medium",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("UserProgress", UserProgressSchema);