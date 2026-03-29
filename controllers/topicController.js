const Topic = require("../models/Topic");


exports.createTopic = async (req, res) => {
  try {
    const result = await Topic.createTopic(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllTopics = async (req, res) => {
  try {
    const result = await Topic.getAllTopics();
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTopicById = async (req, res) => {
  try {
    const result = await Topic.getTopicById(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateTopic = async (req, res) => {
  try {
    const result = await Topic.updateTopic(req.params.id, req.body);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteTopic = async (req, res) => {
  try {
    const result = await Topic.deleteTopic(req.params.id);
    res.json({ message: "Deleted", result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};