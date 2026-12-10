import express from "express";
import router from "./routes/auth.routes";
const app=express();

app.use(express.json());

app.get("/",(req,res)=>{
    console.log("connected")
})
app.use("/auth",router);

export default app;