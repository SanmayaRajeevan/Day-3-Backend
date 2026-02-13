// 1.Install mongoose using npm i mongoose
// 2.Import mongoose
var mongoose = require("mongoose");


// Connect to db
// mongoose
//   .connect("Conection string")
//   .then(()=>{})
//   .catch(()=>{})

mongoose
  .connect("mongodb+srv://test:test@cluster0.00effkt.mongodb.net/test?appName=Cluster0")
  .then(()=>{
    console.log("Connected to db");
  })
  .catch((err)=>{
    console.log(err);
  });