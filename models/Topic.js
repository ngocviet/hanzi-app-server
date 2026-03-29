// models/Topic.js
const mongoose = require("mongoose");

const TopicSchema = new mongoose.Schema(
  {
    name: { type: String, unique: true },
    description: String,

    hanziIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Hanzi",
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Topic", TopicSchema);