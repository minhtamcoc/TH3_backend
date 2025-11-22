const express = require("express");
const Photo = require("../db/photoModel");
const User = require("../db/userModel");
const router = express.Router();

router.post("/", async (request, response) => {});

router.get("/", async (request, response) => {});

router.get("/:id", async (request, response) => {
  try {
    const userId = request.params.id;

    const user = await User.findById(userId);
    if (!user) {
      return response
        .status(400)
        .json({ message: "Không tìm thấy người dùng với ID này" });
    }

    const photos = await Photo.find({ user_id: userId }).populate({
      path: "comments.user_id",
      select: "_id first_name last_name",
    });

    const formattedPhotos = photos.map((photo) => ({
      _id: photo._id,
      user_id: photo.user_id,
      file_name: photo.file_name,
      date_time: photo.date_time,
      comments: photo.comments.map((comment) => ({
        _id: comment._id,
        comment: comment.comment,
        date_time: comment.date_time,
        user: {
          _id: comment.user_id._id,
          first_name: comment.user_id.first_name,
          last_name: comment.user_id.last_name,
        },
      })),
    }));

    response.status(200).json(formattedPhotos);
  } catch (error) {
    console.error("Error fetching photo:", error);
    response.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
