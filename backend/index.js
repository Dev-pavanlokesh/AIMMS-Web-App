
require("dotenv").config();
const express=require("express");
const cors=require("cors");
require("./config/db")();
const app=express();
app.use(cors());
app.use(express.json());
app.use("/api/auth",require("./routes/auth"));
app.use("/api/courses",require("./routes/courses"));
app.use("/api/requests",require("./routes/requests"));
app.listen(process.env.PORT,()=>console.log("Backend running"));
