import  app from "./src/app.js";
//import dotenv from "dotenv";
import "dotenv/config";
import connectDB from "./src/config/db.js";


connectDB();


const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});

