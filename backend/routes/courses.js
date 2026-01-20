const r = require("express").Router();
const Course = require("../models/Course");
const Request = require("../models/Request");
const auth = require("../middleware/auth");

/* PROFESSOR: add course */
r.post("/", auth(["professor"]), async (req, res) => {
  const { code, name, credits, maxSeats } = req.body;

  await Course.create({
    code,
    name,
    credits,
    maxSeats,
    branch: req.user.branch,
    professor: req.user.id
  });

  res.json({ msg: "Course added" });
});

/* STUDENT / PROFESSOR: get branch courses + filled seats */
r.get("/branch", auth(["student", "professor"]), async (req, res) => {
  const courses = await Course.find({ branch: req.user.branch });

  const data = await Promise.all(
    courses.map(async (c) => {
      const count = await Request.countDocuments({
        course: c._id,
        status: "approved"
      });

      return {
        ...c.toObject(),
        filledSeats: count
      };
    })
  );

  res.json(data);
});

/* PROFESSOR / ADMIN: delete course */
r.delete("/:id", auth(["professor", "admin"]), async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  await Request.deleteMany({ course: req.params.id });
  res.json({ msg: "Course deleted" });
});

module.exports = r;
