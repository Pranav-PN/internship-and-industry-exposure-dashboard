const jwt = require("jsonwebtoken");
const { readStore, withoutPassword } = require("../data/store");

function protect(req, res, next) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not authorized" });
  }

  const token = authHeader.slice(7);

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "interninsight_local_secret");
    const store = readStore();
    const user = store.users.find((item) => item._id === decoded.id);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }
    req.user = withoutPassword(user);
    next();
  } catch (error) {
    res.status(401).json({ message: "Token invalid" });
  }
}

module.exports = { protect };
