const express = require("express");
const router = express.Router();
const { purchase } = require("../controllers/purchase.controller");
const auth = require("../middleware/auth");

router.post("/", auth, purchase);

module.exports = router;