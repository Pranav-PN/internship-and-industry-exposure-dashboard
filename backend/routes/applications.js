const express = require("express");
const { protect } = require("../middleware/auth");
const { readStore, writeStore, nextId, now } = require("../data/store");

const router = express.Router();

router.get("/", protect, (req, res) => {
  const store = readStore();
  const applications = store.applications
    .filter((item) => item.user === req.user._id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json({ applications });
});

router.post("/", protect, (req, res) => {
  const store = readStore();
  const { company, role, sector = "", type = "Paid", status = "wishlist", priority = "medium" } = req.body;

  if (!company || !role) {
    return res.status(400).json({ message: "Company and role are required" });
  }

  const application = {
    _id: nextId("application"),
    user: req.user._id,
    company,
    role,
    sector,
    type,
    status,
    priority,
    createdAt: now(),
    updatedAt: now(),
  };

  store.applications.push(application);
  writeStore(store);
  res.status(201).json({ application });
});

router.put("/:id", protect, (req, res) => {
  const store = readStore();
  const application = store.applications.find(
    (item) => item._id === req.params.id && item.user === req.user._id
  );

  if (!application) {
    return res.status(404).json({ message: "Application not found" });
  }

  Object.assign(application, req.body, { updatedAt: now() });
  writeStore(store);
  res.json({ application });
});

router.delete("/:id", protect, (req, res) => {
  const store = readStore();
  const index = store.applications.findIndex(
    (item) => item._id === req.params.id && item.user === req.user._id
  );

  if (index === -1) {
    return res.status(404).json({ message: "Application not found" });
  }

  store.applications.splice(index, 1);
  writeStore(store);
  res.json({ message: "Deleted" });
});

module.exports = router;
