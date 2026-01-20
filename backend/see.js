require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

mongoose.connect(process.env.MONGO_URI);

async function seed() {
  await User.deleteMany();

  const branches = ["CSE", "ECE", "ME", "CE"];
  const users = [];

  /* ================= ADMIN ================= */
  users.push({
    name: "Admin",
    email: "admin@college.com",
    password: "admin",
    role: "admin"
  });

  /* ================= STUDENTS (40) ================= */
  const studentNames = {
    CSE: ["Alice","Bob","Charlie","David","Eve","Frank","Grace","Hank","Ivy","Jack"],
    ECE: ["Kiran","Liam","Mona","Nina","Oscar","Paul","Quinn","Rita","Sam","Tina"],
    ME: ["Uma","Victor","Will","Xena","Yash","Zara","Aman","Bhavya","Chirag","Deepak"],
    CE: ["Eshan","Farah","Gautam","Heena","Ishaan","Jyoti","Kartik","Lavanya","Mohit","Nupur"]
  };

  for (const branch of branches) {
    studentNames[branch].forEach((name) => {
      users.push({
        name,
        email: `${name.toLowerCase()}@student.com`,
        password: name.toLowerCase(),
        role: "student",
        branch
      });
    });
  }

  /* ================= PROFESSORS (16) ================= */
  const professorNames = {
    CSE: ["Arjun","Meera","Ravi","Neha"],
    ECE: ["Amit","Suman","KiranP","Anita"],
    ME: ["Raj","Sunil","Pooja","Vikas"],
    CE: ["Nikhil","Sneha","Manoj","Ritika"]
  };

  for (const branch of branches) {
    professorNames[branch].forEach((name) => {
      users.push({
        name: `Prof${name}`,
        email: `${name.toLowerCase()}@${branch.toLowerCase()}.com`,
        password: `prof${name.toLowerCase()}`,
        role: "professor",
        branch
      });
    });
  }

  await User.insertMany(users);

  console.log("✅ Seed complete:");
  console.log("• 40 Students (10 per branch)");
  console.log("• 16 Professors (4 per branch)");
  console.log("• 1 Admin");

  process.exit();
}

seed();
