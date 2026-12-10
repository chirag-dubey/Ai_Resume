import  app from "./src/app";
import dotenv from "dotenv";
import connectDB from "./src/config/db";

dotenv.config();
connectDB();

app.listen("3000",()=>{
    console.log("port listen to 3000")
})

