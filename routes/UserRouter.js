const express = require("express");
const User = require("../db/userModel");
const router = express.Router();

router.post("/", async (request, response) => {});

router.get("/", async (request, response) => {});
/*
router.get("/list", async (request, response) => {
  try {
    const users = await User.find().select("_id first_name last_name");

    response.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    response.status(500).json({ message: "Internal server error" });
  }
});
*/
router.get("/list", async (req, res) => {
  try {
    const users = await User.find({}).select("_id first_name last_name").lean();
    res.status(200).json(users);
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});
router.get("/:id", async (request, response) => {
  const { id } = request.params;

  try {
    const user = await User.findById(id);
    response.status(200).json(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    response.status(400).json({ message: "Internal server error" });
  }
});

module.exports = router;
