const express = require("express");
const router = express.Router();
const controller = require("../controllers/lessonController");

router.post("/", controller.createLesson);
router.get("/", controller.getLessons);

module.exports = router;