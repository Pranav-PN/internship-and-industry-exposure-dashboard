const express = require("express");
const jwt = require("jsonwebtoken");
const { protect } = require("../middleware/auth");
const { readStore, writeStore, nextId, now, withoutPassword } = require("../data/store");

const router = express.Router();

function signToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET || "interninsight_local_secret", {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });
}

router.post("/register", async (req, res) => {
  const store = readStore();
  const { name, email, password, department = "", year = "" } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email and password are required" });
  }

  const existingUser = store.users.find(
    (user) => user.email.toLowerCase() === email.toLowerCase()
  );

  if (existingUser) {
    existingUser.name = name || existingUser.name;
    existingUser.department = department || existingUser.department;
    existingUser.year = year || existingUser.year;
    existingUser.updatedAt = now();
    writeStore(store);
    return res.status(200).json({
      token: signToken(existingUser._id),
      user: withoutPassword(existingUser),
    });
  }

  const user = {
    _id: nextId("user"),
    name,
    email: email.toLowerCase(),
    password: password || "demo-password",
    role: "student",
    department,
    year,
    bio: "",
    linkedIn: "",
    internshipStatus: "not_started",
    badges: [],
    createdAt: now(),
    updatedAt: now(),
  };

  store.users.push(user);
  writeStore(store);

  res.status(201).json({
    token: signToken(user._id),
    user: withoutPassword(user),
  });
});

router.post("/login", async (req, res) => {
  const store = readStore();
  const { email, password } = req.body;
  const normalizedEmail = String(email || "").trim().toLowerCase();
  if (!normalizedEmail) {
    return res.status(400).json({ message: "Email is required" });
  }

  let user = store.users.find((item) => item.email === normalizedEmail);

  if (!user) {
    const guessedName = normalizedEmail.split("@")[0] || "guest";
    user = {
      _id: nextId(store, "user"),
      name: guessedName
        .split(/[._-]/)
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ") || "Guest User",
      email: normalizedEmail,
      password: password || "demo-password",
      role: "student",
      department: "Exploring",
      year: "Open Viewer",
      bio: "",
      linkedIn: "",
      internshipStatus: "searching",
      badges: [],
      createdAt: now(),
      updatedAt: now(),
    };
    store.users.push(user);
    writeStore(store);
  }

  res.json({
    token: signToken(user._id),
    user: withoutPassword(user),
  });
});

router.get("/me", protect, (req, res) => {
  res.json({ user: req.user });
});

router.put("/update", protect, (req, res) => {
  const store = readStore();
  const user = store.users.find((item) => item._id === req.user._id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const allowedFields = ["name", "department", "year", "bio", "linkedIn", "internshipStatus"];
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      user[field] = req.body[field];
    }
  });
  user.updatedAt = now();
  writeStore(store);

  res.json({ user: withoutPassword(user) });
});

module.exports = router;
