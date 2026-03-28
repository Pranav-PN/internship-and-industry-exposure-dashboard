const express = require("express");
const { protect } = require("../middleware/auth");
const { readStore, writeStore, nextId, now } = require("../data/store");

const router = express.Router();

router.get("/", (req, res) => {
  const store = readStore();
  const { reviewId, storyId } = req.query;
  let comments = [...store.comments].filter((item) => !item.parentComment);

  if (reviewId) {
    comments = comments.filter((item) => item.reviewId === reviewId);
  }
  if (storyId) {
    comments = comments.filter((item) => item.storyId === storyId);
  }

  comments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json({ comments });
});

router.post("/", protect, (req, res) => {
  const store = readStore();
  const { body, reviewId = null, storyId = null, parentComment = null } = req.body;
  if (!body) {
    return res.status(400).json({ message: "Comment body is required" });
  }

  const comment = {
    _id: nextId("comment"),
    user: req.user._id,
    userName: req.user.name,
    reviewId,
    storyId,
    body,
    likes: [],
    parentComment,
    replies: [],
    createdAt: now(),
    updatedAt: now(),
  };

  store.comments.unshift(comment);
  if (parentComment) {
    const parent = store.comments.find((item) => item._id === parentComment);
    if (parent) {
      parent.replies = [...(parent.replies || []), comment._id];
      parent.updatedAt = now();
    }
  }
  writeStore(store);
  res.status(201).json({ comment });
});

router.put("/:id/like", protect, (req, res) => {
  const store = readStore();
  const comment = store.comments.find((item) => item._id === req.params.id);
  if (!comment) {
    return res.status(404).json({ message: "Comment not found" });
  }
  const alreadyLiked = comment.likes.includes(req.user._id);
  comment.likes = alreadyLiked
    ? comment.likes.filter((id) => id !== req.user._id)
    : [...comment.likes, req.user._id];
  comment.updatedAt = now();
  writeStore(store);
  res.json({ likes: comment.likes.length });
});

module.exports = router;
