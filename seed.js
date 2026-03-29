const mongoose = require("mongoose");

const Hanzi = require("./models/Hanzi");
const Lesson = require("./models/Lesson");
const Topic = require("./models/Topic");

const uri = "mongodb://lengocviet31983:lengocviet31983@ac-rofntne-shard-00-00.6wz0612.mongodb.net:27017,ac-rofntne-shard-00-01.6wz0612.mongodb.net:27017,ac-rofntne-shard-00-02.6wz0612.mongodb.net:27017/hanziDB?ssl=true&replicaSet=atlas-zzuelp-shard-0&authSource=admin&appName=Cluster0"; // dán chuỗi đã sửa

async function seed() {
  try {
    await mongoose.connect(uri);

    console.log("🔥 Connected MongoDB");

    // clear old data
    await Hanzi.deleteMany();
    await Lesson.deleteMany();
    await Topic.deleteMany();

    // =========================
    // 1. TOPICS
    // =========================
    const topics = await Topic.insertMany([
      { name: "food", description: "Ẩm thực" },
      { name: "life", description: "Cuộc sống" },
      { name: "work", description: "Công việc" },
    ]);

    const topicMap = Object.fromEntries(
      topics.map((t) => [t.name, t._id])
    );

    // =========================
    // 2. HANZI (20 chữ)
    // =========================
    const hanziList = await Hanzi.insertMany([
      {
        character: "吃",
        topics: ["food", "life"],
        senses: [
          {
            pinyin: "chī",
            partOfSpeech: "verb",
            partOfSpeechSymbol: "v.",
            meaningVi: "ăn",
            meaningEn: "to eat",
            explanation: "Dùng khi nói về hành động ăn uống",
            examples: [
              {
                sentence: "我吃饭",
                meaning: "Tôi ăn cơm",
              },
            ],
          },
        ],
        difficulty: "easy",
        level: "HSK1",
      },

      {
        character: "喝",
        topics: ["food"],
        senses: [
          {
            pinyin: "hē",
            partOfSpeech: "verb",
            partOfSpeechSymbol: "v.",
            meaningVi: "uống",
            meaningEn: "to drink",
            explanation: "Dùng cho đồ uống",
            examples: [
              { sentence: "我喝水", meaning: "Tôi uống nước" },
            ],
          },
        ],
        difficulty: "easy",
        level: "HSK1",
      },

      {
        character: "看",
        topics: ["life"],
        senses: [
          {
            pinyin: "kàn",
            partOfSpeech: "verb",
            partOfSpeechSymbol: "v.",
            meaningVi: "xem / nhìn",
            meaningEn: "to see / watch",
            explanation: "Dùng khi quan sát",
            examples: [
              { sentence: "我看电视", meaning: "Tôi xem TV" },
            ],
          },
        ],
        difficulty: "easy",
        level: "HSK1",
      },

      {
        character: "说",
        topics: ["life"],
        senses: [
          {
            pinyin: "shuō",
            partOfSpeech: "verb",
            partOfSpeechSymbol: "v.",
            meaningVi: "nói",
            meaningEn: "to speak",
            explanation: "Dùng trong giao tiếp",
            examples: [
              { sentence: "他说中文", meaning: "Anh ấy nói tiếng Trung" },
            ],
          },
        ],
        difficulty: "easy",
        level: "HSK1",
      },

      {
        character: "写",
        topics: ["life"],
        senses: [
          {
            pinyin: "xiě",
            partOfSpeech: "verb",
            partOfSpeechSymbol: "v.",
            meaningVi: "viết",
            meaningEn: "to write",
            explanation: "Dùng khi viết chữ",
            examples: [
              { sentence: "我写字", meaning: "Tôi viết chữ" },
            ],
          },
        ],
        difficulty: "easy",
        level: "HSK1",
      },

      {
        character: "学",
        topics: ["work", "life"],
        senses: [
          {
            pinyin: "xué",
            partOfSpeech: "verb",
            partOfSpeechSymbol: "v.",
            meaningVi: "học",
            meaningEn: "to learn",
            explanation: "Dùng trong học tập",
            examples: [
              { sentence: "我学习中文", meaning: "Tôi học tiếng Trung" },
            ],
          },
        ],
        difficulty: "easy",
        level: "HSK1",
      },

      {
        character: "工",
        topics: ["work"],
        senses: [
          {
            pinyin: "gōng",
            partOfSpeech: "noun",
            partOfSpeechSymbol: "n.",
            meaningVi: "công việc",
            meaningEn: "work",
            explanation: "Thành phần của 工作",
            examples: [],
          },
        ],
        difficulty: "medium",
        level: "HSK1",
      },

      {
        character: "作",
        topics: ["work"],
        senses: [
          {
            pinyin: "zuò",
            partOfSpeech: "verb",
            partOfSpeechSymbol: "v.",
            meaningVi: "làm",
            meaningEn: "to do / make",
            explanation: "Thường đi với 工作",
            examples: [
              { sentence: "工作", meaning: "công việc" },
            ],
          },
        ],
        difficulty: "medium",
        level: "HSK1",
      },
    ]);

    // thêm 12 hanzi random đơn giản
    const moreChars = [
      "好","大","小","人","你","我","他","她","有","在","是","不"
    ];

    const moreHanzi = moreChars.map((c) => ({
      character: c,
      topics: ["life"],
      senses: [
        {
          pinyin: "",
          partOfSpeech: "unknown",
          partOfSpeechSymbol: "",
          meaningVi: "",
          meaningEn: "",
          explanation: "",
          examples: [],
        },
      ],
      difficulty: "easy",
      level: "HSK1",
    }));

    await Hanzi.insertMany(moreHanzi);

    const allHanzi = await Hanzi.find();

    // =========================
    // 3. LESSONS
    // =========================
    await Lesson.insertMany([
      {
        title: "Bài 1: Ăn uống cơ bản",
        description: "Từ vựng về ăn uống",
        level: "HSK1",
        hanziIds: allHanzi.slice(0, 3).map((h) => h._id),
        order: 1,
        goal: {
          newWords: 10,
          reviewWords: 5,
        },
      },
      {
        title: "Bài 2: Giao tiếp cơ bản",
        description: "Hành động giao tiếp hàng ngày",
        level: "HSK1",
        hanziIds: allHanzi.slice(3, 8).map((h) => h._id),
        order: 2,
        goal: {
          newWords: 12,
          reviewWords: 8,
        },
      },
    ]);

    console.log("✅ Seed completed successfully");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();