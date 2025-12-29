import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import Routes from "./routes/userRoutes.js";
import cors from "cors";   


const app = express();
app.use(bodyParser.json());
app.use(cors());    
dotenv.config();

const PORT = process.env.PORT || 8000;
const MONGOURL = process.env.MONGO_URL;


mongoose.connect(MONGOURL)
    .then(() => {
        console.log("DB connected successfully.");
        app.listen(PORT, () => {
            console.log(`Server running on port: ${PORT}`);
        });
    })
    .catch(error => {
        console.error(error);
    });

app.use("/api", Routes);

