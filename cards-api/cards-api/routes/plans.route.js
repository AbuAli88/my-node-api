const express = require("express");
const router = express.Router();
const plansController = require("../controllers/post.controller");
const authMiddleware = require("../middleware/auth");

// GET all posts
router.get("/", authMiddleware, (req, res) => {
  const id = parseInt(req.user.id);
  const plans = plansController.planById(id);

  if (!plans){
    return res.status(404).json({message: "not found"});
  }
  res.json(plans);
});

// GET a single post by ID
router.get("/:id", authMiddleware, (req, res) => {
  let id = parseInt(req.params.id);
  let plans = plansController.getPlansById(id);

  if (userId !== post.userId) {
    return res.status(401).json({ message: "لاتصير لوتي!...." });
  }

  if (plans) {
    res.json(plans);
  } else {
    res.status(404).json({ message: "Post not found" });
  }
});

module.exports = router;
