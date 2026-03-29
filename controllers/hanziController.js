// controllers/hanziController.js
const Hanzi = require("../models/Hanzi");

// CREATE
exports.createHanzi = async (req, res) => {
  try {
    const hanzi = await Hanzi.create(req.body);
    res.json(hanzi);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL
exports.getAllHanzi = async (req, res) => {
  try {
    const data = await Hanzi.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ONE
exports.getHanziById = async (req, res) => {
  try {
    const data = await Hanzi.findById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
exports.updateHanzi = async (req, res) => {
  try {
    const data = await Hanzi.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
exports.deleteHanzi = async (req, res) => {
  try {
    await Hanzi.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};