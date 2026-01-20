const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Course",
  new mongoose.Schema({
    code: String,
    name: String,
    credits: Number,
    maxSeats: Number,
    branch: String,
    professor: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  })
);
