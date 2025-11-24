import express from "express";
import dotenv from "dotenv";
import authRoutes from "./src/routes/authRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import { connectdb } from "./src/config/database.js";


const app = express();
app.use(express.json());
dotenv.config();

connectdb();


app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);


app.listen(5003, () => {
  console.log("Server Started ");
});
