// routes/hanziRoutes.js
const express = require("express");
const router = express.Router();

const controller = require("../controllers/hanziController");

router.post("/", controller.createHanzi);
router.get("/", controller.getAllHanzi);
router.get("/:id", controller.getHanziById);
router.put("/:id", controller.updateHanzi);
router.delete("/:id", controller.deleteHanzi);

module.exports = router;