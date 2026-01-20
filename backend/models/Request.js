
const mongoose = require("mongoose");
module.exports = mongoose.model("Request",new mongoose.Schema({
  student:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
  course:{type:mongoose.Schema.Types.ObjectId,ref:"Course"},
  status:{type:String,default:"pending"}
}));
