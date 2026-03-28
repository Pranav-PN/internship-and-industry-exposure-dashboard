const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
require("dotenv").config();
const { ensureStoreFile, storePath } = require("./data/store");

const authRoutes = require("./routes/auth");
const reviewRoutes = require("./routes/reviews");
const commentRoutes = require("./routes/comments");
const applicationRoutes = require("./routes/applications");
const userRoutes = require("./routes/users");
const talentRoutes = require("./routes/talent");

const app = express();
const port = process.env.PORT || 5000;

ensureStoreFile();

app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    mode: "file",
    storage: storePath,
    message: "InternInsight backend is running with local JSON persistence",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/users", userRoutes);
app.use("/api/talent", talentRoutes);

app.listen(port, () => {
  console.log(`InternInsight backend running at http://localhost:${port}`);
  console.log(`Mode: JSON file persistence at ${storePath}`);
});
