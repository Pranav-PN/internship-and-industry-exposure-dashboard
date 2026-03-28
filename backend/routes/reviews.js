const express = require("express");
const { protect } = require("../middleware/auth");
const { readStore, writeStore, nextId, now } = require("../data/store");

const router = express.Router();

router.get("/", (req, res) => {
  const store = readStore();
  const { sector, type, company } = req.query;
  let reviews = [...store.reviews];

  if (sector && sector !== "All") {
    reviews = reviews.filter((item) => item.sector === sector);
  }
  if (type && type !== "All") {
    reviews = reviews.filter((item) => item.type === type);
  }
  if (company) {
    reviews = reviews.filter((item) =>
      item.company.toLowerCase().includes(String(company).toLowerCase())
    );
  }

  reviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json({ reviews, count: reviews.length });
});

router.post("/", protect, (req, res) => {
  const store = readStore();
  const { company, sector, type, stipend = 0, duration = "", rating, title, body } = req.body;

  if (!company || !sector || !type || !rating || !title || !body) {
    return res.status(400).json({ message: "Required review fields are missing" });
  }

  const review = {
    _id: nextId("review"),
    user: req.user._id,
    userName: req.user.name,
    userDept: req.user.department || "",
    company,
    sector,
    type,
    stipend: Number(stipend) || 0,
    duration,
    rating: Number(rating),
    title,
    body,
    pros: req.body.pros || [],
    cons: req.body.cons || [],
    wouldRecommend: req.body.wouldRecommend !== false,
    likes: [],
    isApproved: true,
    createdAt: now(),
    updatedAt: now(),
  };

  store.reviews.unshift(review);
  writeStore(store);
  res.status(201).json({ review });
});

router.put("/:id/like", protect, (req, res) => {
  const store = readStore();
  const review = store.reviews.find((item) => item._id === req.params.id);
  if (!review) {
    return res.status(404).json({ message: "Review not found" });
  }

  const alreadyLiked = review.likes.includes(req.user._id);
  review.likes = alreadyLiked
    ? review.likes.filter((id) => id !== req.user._id)
    : [...review.likes, req.user._id];
  review.updatedAt = now();
  writeStore(store);

  res.json({ likes: review.likes.length, liked: !alreadyLiked });
});

router.delete("/:id", protect, (req, res) => {
  const store = readStore();
  const index = store.reviews.findIndex(
    (item) => item._id === req.params.id && item.user === req.user._id
  );

  if (index === -1) {
    return res.status(404).json({ message: "Review not found" });
  }

  store.reviews.splice(index, 1);
  writeStore(store);
  res.json({ message: "Review deleted" });
});

module.exports = router;
