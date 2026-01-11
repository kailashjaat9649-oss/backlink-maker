const express = require("express");
const router = express.Router();
const controller = require("../controllers/backlinkController");

router.post("/", controller.createBacklinks);

module.exports = router;
