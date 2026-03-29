const mongoose = require("mongoose");

const ExampleSchema = new mongoose.Schema(
  {
    sentence: String,
    meaning: String,
    highlight: Boolean, // chưa có ý tưởng dùng
  },
  { _id: false }
);

const SenseSchema = new mongoose.Schema(
  {
    pinyin: String,              // pinyi
    partOfSpeech: String,       // loại từ
    partOfSpeechSymbol: String,       // loại từ (theo ký hiệu tiếng anh)

    meaningVi: String,
    meaningEn: String,

    explanation: String,        // cách dùng trong ngữ cảnh

    examples: [ExampleSchema], // ví dụ sử dụng từ ngày
  },
  { _id: false }
);

const HanziSchema = new mongoose.Schema(
  {
    character: { type: String, required: true, unique: true }, // chữ hán chính

    // 🔥 quan trọng nhất
    topics: [String],        // food, life, work...
    senses: [SenseSchema], // pinyi, loại từ, ý nghĩa

    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "medium",
    }, // độ khó

    // CHƯA CẦN DÙNG
    strokes: Number, // số nét viêt
    radical: String, // bộ thủ
    components: [String], // thành phần cấu tạo
    level: { type: String }, // HSK1 - HSK6
    mnemonic: String, // mẹo ghi nhớ
    basePronunciation: [String], // danh sách đọc tổng quát

  },
  { timestamps: true }
);

module.exports = mongoose.model("Hanzi", HanziSchema);