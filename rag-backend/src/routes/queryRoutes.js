
const express = require("express");
const router = express.Router();

const {askQuestion} = require("../controllers/queryController");
const auth = require("../middleware/auth");

router.post("/askQuestion",auth, askQuestion);

module.exports = router;