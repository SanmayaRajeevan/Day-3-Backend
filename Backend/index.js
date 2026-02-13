// 1.npm init
// 2.npm i express - installed express
// 3.Importing express
var express = require("express");
var port = 3000;
require("./db");

// Import the model file
var user = require("./model");

// Initializing express
var app = express();

// Middlewarr
app.use(express.json());

// API

// To add data to db
app.post("/", async (req,res) => {
    try {
        await user(req.body).save();
        res.send("Data Added Successfully")
    } catch (error) {
        console.log(err)
    }
});

// to view all the data from db
app.get("/u", async (req,res) => {
    try {
        const users = await user.find();
        res.send(users);
    } catch (error) {
        console.log(err);
    }

});

// app.method('/url',(req,res)=>{})
app.get('/',(req,res)=>{
    res.send("Welcome to node!")
});

app.get('/l',(req,res)=>{
    res.send("Welcome to login page!");
});

// Server in listening mode
app.listen(port,()=>{
    console.log(`Server is running in ${port}`)
});