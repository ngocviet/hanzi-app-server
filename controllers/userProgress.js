const UserProgress = require("../models/UserProgress");

// update progress mỗi lần học
exports.updateProgress = async (req, res) => {
  try {
    const { userId, hanziId, isCorrect } = req.body;

    let progress = await UserProgress.findOne({ userId, hanziId });

    if (!progress) {
      progress = new UserProgress({ userId, hanziId });
    }

    progress.seenCount += 1;

    if (isCorrect) {
      progress.correctCount += 1;
    }

    progress.mastery =
      progress.correctCount / progress.seenCount;

    progress.lastReviewedAt = new Date();

    await progress.save();

    res.json(progress);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};