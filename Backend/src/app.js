import express from "express";
import router from "./routes/auth.routes.js";
import cookieParser from "cookie-parser"
import cors from "cors";
import interviewRouter from "./routes/interview.routes.js";

const app=express();
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://ai-resume-1-7xaj.onrender.com"
    ],
    credentials: true
}));redentials:true

app.use(express.json());
app.use(cookieParser())

app.get("/", (req, res) => {
    res.status(200).send("Backend is running successfully");
});
app.use("/auth",router);
app.use("/interview",interviewRouter)
export default app;