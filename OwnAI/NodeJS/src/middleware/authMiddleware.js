import jwt from "jsonwebtoken";
import { AppDataSource } from "../config/database.js";
import User from "../entity/User.js";


export const auth = async (req, res, next) => {
    try {

        const token = req.headers.authorization?.split(" ")[1];

        if (!token) return res.status(401).json({ message: "Token required" });

        const decoded = jwt.verify(token, process.env.SECRETKEY);
       
        const userRepo = AppDataSource.getRepository(User);

        const user = await userRepo.findOneBy({ id: decoded.id });
       

        if (!user) return res.status(401).json({ message: "Invalid token" });

        req.user = user;
        next();
    } catch (error) {
        res.status(401).json({ message: "Unauthorized", error });
    }
};

export const isAdmin = (req, res, next) => {
    if (req.user.role !== "Admin")
        return res.status(403).json({ message: "Admin access required" });
    next();
};
