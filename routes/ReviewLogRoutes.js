const express = require("express");
const router = express.Router();
const controller = require("../controllers/reviewLogController");

router.post("/", controller.createLog);

module.exports = router;