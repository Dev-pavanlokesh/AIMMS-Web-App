const r = require("express").Router();
const Request = require("../models/Request");
const Course = require("../models/Course");
const auth = require("../middleware/auth");

/* STUDENT: register */
r.post("/", auth(["student"]), async (req, res) => {
  const { course } = req.body;

  const exists = await Request.findOne({
    student: req.user.id,
    course
  });
  if (exists) return res.status(400).json({ msg: "Already registered" });

  const approvedCount = await Request.countDocuments({
    course,
    status: "approved"
  });

  const c = await Course.findById(course);
  if (approvedCount >= c.maxSeats) {
    return res.status(400).json({ msg: "Course is full" });
  }

  await Request.create({
    student: req.user.id,
    course
  });

  res.json({ msg: "Registered" });
});

/* STUDENT: own requests */
r.get("/student", auth(["student"]), async (req, res) => {
  const reqs = await Request.find({ student: req.user.id }).populate("course");
  res.json(reqs);
});

/* PROFESSOR / ADMIN */
r.get("/", auth(["professor", "admin"]), async (req, res) => {
  const reqs = await Request.find()
    .populate("student")
    .populate("course");
  res.json(reqs);
});

/* PROFESSOR: approve / reject */
r.patch("/:id", auth(["professor"]), async (req, res) => {
  await Request.findByIdAndUpdate(req.params.id, {
    status: req.body.status
  });
  res.json({ msg: "Updated" });
});

/* STUDENT: deregister */
r.delete("/:id", auth(["student", "admin"]), async (req, res) => {
  await Request.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

module.exports = r;
