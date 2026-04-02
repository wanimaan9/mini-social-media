require("dotenv").config();
const express=require("express");
const mongoose =require("mongoose");
const cors=require("cors");
const app=express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.log('Failed to connect to MongoDB', err));

app.use("/api/auth", require("./routes/auth"));
app.use("/api/posts", require("./routes/post"));

app.listen(process.env.PORT,()=>{
    console.log('server is running on the port');

})