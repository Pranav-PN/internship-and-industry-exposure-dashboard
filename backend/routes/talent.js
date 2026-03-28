const express = require("express");
const { protect } = require("../middleware/auth");
const { readStore, writeStore, nextId, now } = require("../data/store");

const router = express.Router();

router.get("/", (req, res) => {
  const store = readStore();
  const profiles = (store.talentProfiles || []).sort(
    (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
  );
  res.json({ profiles });
});

router.get("/mine", protect, (req, res) => {
  const store = readStore();
  const profile = (store.talentProfiles || []).find((item) => item.user === req.user._id) || null;
  res.json({ profile });
});

router.post("/", protect, (req, res) => {
  const store = readStore();
  store.talentProfiles = store.talentProfiles || [];

  const existing = store.talentProfiles.find((item) => item.user === req.user._id);

  if (existing) {
    Object.assign(existing, req.body, {
      name: req.user.name,
      department: req.user.department || "",
      updatedAt: now(),
    });
    writeStore(store);
    return res.json({ profile: existing });
  }

  const profile = {
    _id: nextId(store, "talent"),
    user: req.user._id,
    name: req.user.name,
    department: req.user.department || "",
    preferredRole: req.body.preferredRole || "",
    location: req.body.location || "",
    portfolio: req.body.portfolio || "",
    pitch: req.body.pitch || "",
    skills: req.body.skills || [],
    createdAt: now(),
    updatedAt: now(),
  };

  store.talentProfiles.push(profile);
  writeStore(store);
  res.status(201).json({ profile });
});

module.exports = router;
