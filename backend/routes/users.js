const express = require("express");
const { readStore, withoutPassword } = require("../data/store");

const router = express.Router();

router.get("/leaderboard", (req, res) => {
  const store = readStore();
  const leaderboard = store.users
    .map((user) => ({
      ...withoutPassword(user),
      reviewCount: store.reviews.filter((review) => review.user === user._id).length,
    }))
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, 20);

  res.json({ leaderboard });
});

router.get("/:id/profile", (req, res) => {
  const store = readStore();
  const user = store.users.find((item) => item._id === req.params.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const reviews = store.reviews.filter((review) => review.user === user._id);
  res.json({ user: withoutPassword(user), reviews });
});

module.exports = router;
