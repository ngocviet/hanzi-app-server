const ReviewLog = require("../models/ReviewLog");

exports.createLog = async (req, res) => {
  try {
    const log = await ReviewLog.create(req.body);
    res.json(log);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};