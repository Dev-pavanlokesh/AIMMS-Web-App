
const r=require("express").Router();
const User=require("../models/User");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");
r.post("/login", async(req,res)=>{
  const u=await User.findOne({email:req.body.email});
  if(!u||!await bcrypt.compare(req.body.password,u.password))
    return res.status(401).json({msg:"Invalid"});
  res.json({
    token:jwt.sign({id:u._id,role:u.role,branch:u.branch},process.env.JWT_SECRET),
    user:u
  });
});
module.exports=r;
