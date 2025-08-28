const bodyParser = require('body-parser');
let express = require('express');
let app = express();
require('dotenv').config();
console.log("Hello World");
app.use((req,res,next)=>{
    console.log(`${req.method} ${req.path} - ${req.ip}`);
    next();
});
app.use(bodyParser.urlencoded({extended: false}));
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
app.get("/now", (req, res, next) => {
  req.time = new Date().toString();
  next();
}, (req, res) => {
  res.json({ time: req.time });
});
app.get("/:word/echo", (req, res) => {
  res.json({echo: req.params.word});
});
app.get("/name", (req,res) =>{
  let firstName = req.query.first;
  let lastName = req.query.last;
  res.json({name :`${firstName} ${lastName}`});
});
app.post("/name", (req,res) =>{
  let firstName = req.body.first;
  let lastName = req.body.last;
  res.json({name :`${firstName} ${lastName}`});
});

























 module.exports = app;
