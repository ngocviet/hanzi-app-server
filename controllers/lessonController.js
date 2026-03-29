const Lesson = require("../models/Lesson");

exports.createLesson = async (req, res) => {
  try {
    const lesson = await Lesson.create(req.body);
    res.json(lesson);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getLessons = async (req, res) => {
  const data = await Lesson.find().populate("hanziIds");
  res.json(data);
};