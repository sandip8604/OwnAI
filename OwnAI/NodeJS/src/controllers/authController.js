import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../config/database.js";
import { isEmpty } from "../utils/validate.js";
import User from "../entity/User.js"



export const register = async (req, res) => {
    try {
        const { name, email, password, role, phone, city, country } = req.body;

        if (isEmpty(name) || isEmpty(email) || isEmpty(password))
            return res.status(400).json({ message: "Missing required fields" });

        const userRepo = AppDataSource.getRepository(User);
        const existing = await userRepo.findOneBy({ email });

        if (existing) return res.status(400).json({ message: "Email already used" });

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = userRepo.create({
            name,
            email,
            password: hashedPassword,
            role,
            phone,
            city,
            country
        });

        await userRepo.save(user);

        res.json({ message: "Registered successfully", user });
    } catch (error) {
        res.status(500).json({ error });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const userRepo = AppDataSource.getRepository(User);

        const user = await userRepo.findOneBy({ email });
        if (!user) return res.status(404).json({ message: "User not found" });

        const match = await bcrypt.compare(password, user.password);
        if (!match)
            return res.status(400).json({ message: "Incorrect password" });


        const token = jwt.sign({ id: user.id }, process.env.SECRETKEY, { expiresIn: "1d" });

        res.json({ message: "Login success", token });
    } catch (error) {
        res.status(500).json({ error });
    }
};
