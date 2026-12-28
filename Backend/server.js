import  app from "./src/app.js";
//import dotenv from "dotenv";
import "dotenv/config";
import connectDB from "./src/config/db.js";


connectDB();


app.listen("3000",()=>{
    console.log("port listen to 3000")
})

