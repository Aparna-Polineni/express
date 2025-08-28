let express = require('express');
let app = express();
require('dotenv').config();
console.log("Hello World");
app.use((req,res,next)=>{
    console.log(`${req.method} ${req.path} - ${req.ip}`);
    next();
});
app.get("/", (req, res) => {
  res.sendFile(__dirname+'/views/index.html');
});
app.use("/public", express.static(__dirname+"/public"));
app.get("/json", (req, res) => {
  let response = { message: "Hello json" };

  if (process.env.MESSAGE_STYLE === "uppercase") {
    response.message = response.message.toUpperCase();
  }

  res.json(response); // always send response exactly once
});

























 module.exports = app;
