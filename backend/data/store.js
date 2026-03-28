const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");

const storePath = path.join(__dirname, "store.json");

function now() {
  return new Date().toISOString();
}

function ensureStoreFile() {
  if (fs.existsSync(storePath)) {
    return;
  }

  const demoUserId = "user_demo";
  const initialStore = {
    meta: {
      nextId: 20,
      lastSavedAt: now(),
    },
    users: [
      {
        _id: demoUserId,
        name: "Demo Student",
        email: "demo@interninsight.dev",
        password: bcrypt.hashSync("password123", 10),
        role: "student",
        department: "Computer Science",
        year: "3rd Year",
        bio: "I like building thoughtful student products and testing ideas quickly.",
        linkedIn: "",
        internshipStatus: "searching",
        badges: ["first_review"],
        createdAt: now(),
        updatedAt: now(),
      },
    ],
    reviews: [
      {
        _id: "review_1",
        user: demoUserId,
        userName: "Demo Student",
        userDept: "Computer Science",
        company: "Google",
        sector: "Technology",
        type: "Paid",
        stipend: 60000,
        duration: "2 months",
        rating: 5,
        title: "Strong mentorship and real product exposure",
        body:
          "The best part was how clearly the team explained tradeoffs. I was trusted with real work and got feedback that made me better every week.",
        pros: ["High ownership", "Clear mentor support", "Thoughtful reviews"],
        cons: ["Fast pace during launch weeks"],
        wouldRecommend: true,
        likes: [],
        isApproved: true,
        createdAt: now(),
        updatedAt: now(),
      },
      {
        _id: "review_2",
        user: demoUserId,
        userName: "Demo Student",
        userDept: "Computer Science",
        company: "Deloitte",
        sector: "Consulting",
        type: "Paid",
        stipend: 30000,
        duration: "8 weeks",
        rating: 4,
        title: "Excellent communication-heavy internship",
        body:
          "Great environment for becoming sharper in presentations, structure, and client-ready thinking. Intense, but genuinely valuable.",
        pros: ["Presentation skills", "Strong teammates"],
        cons: ["Deadlines can stack quickly"],
        wouldRecommend: true,
        likes: [],
        isApproved: true,
        createdAt: now(),
        updatedAt: now(),
      },
    ],
    comments: [
      {
        _id: "comment_1",
        user: demoUserId,
        userName: "Demo Student",
        reviewId: "review_1",
        storyId: null,
        body: "This one felt very accurate to what I heard from seniors too.",
        likes: [],
        parentComment: null,
        replies: [],
        createdAt: now(),
        updatedAt: now(),
      },
    ],
    applications: [
      {
        _id: "application_1",
        user: demoUserId,
        company: "Notion",
        role: "Product Intern",
        sector: "Technology",
        status: "interviewing",
        stipend: 45000,
        type: "Paid",
        priority: "high",
        notes: "Strong fit for product sense and writing-heavy work.",
        createdAt: now(),
        updatedAt: now(),
      },
    ],
    talentProfiles: [
      {
        _id: "talent_1",
        user: demoUserId,
        name: "Demo Student",
        department: "Computer Science",
        preferredRole: "Product or analytics intern",
        location: "Bangalore / remote",
        portfolio: "https://example.com/demo-student",
        pitch:
          "I enjoy product thinking, clear writing, and translating messy user feedback into useful decisions.",
        skills: ["Product thinking", "SQL", "Research", "Communication"],
        createdAt: now(),
        updatedAt: now(),
      },
    ],
  };

  fs.writeFileSync(storePath, JSON.stringify(initialStore, null, 2));
}

function readStore() {
  ensureStoreFile();
  return JSON.parse(fs.readFileSync(storePath, "utf8"));
}

function writeStore(store) {
  store.meta = {
    ...(store.meta || {}),
    lastSavedAt: now(),
  };
  fs.writeFileSync(storePath, JSON.stringify(store, null, 2));
  return store;
}

function nextId(store, prefix) {
  const current = store.meta?.nextId || 1;
  store.meta = {
    ...(store.meta || {}),
    nextId: current + 1,
  };
  return `${prefix}_${current}`;
}

function withoutPassword(user) {
  const { password, ...safeUser } = user;
  return {
    ...safeUser,
    id: safeUser._id,
  };
}

module.exports = {
  ensureStoreFile,
  readStore,
  writeStore,
  nextId,
  now,
  withoutPassword,
  storePath,
};
