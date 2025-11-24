import { AppDataSource } from "../config/database.js";
import User from "../entity/User.js";



export const getUsers = async (req, res) => {
    try {
        const repo = AppDataSource.getRepository(User);

        const { search, country } = req.query;

        let where = {};
        if (country) where.country = country;

        let users = await repo.find({ where });

        if (search) {
            users = users.filter(
                (u) => u.name.toLowerCase().includes(search.toLowerCase()) ||
                    u.email.toLowerCase().includes(search.toLowerCase()));
        }
        res.json(users);
    } catch (error) {
        res.status(500).json({ error });
    }
};

export const getUserDetails = async (req, res) => {
    try {
        const userId = Number(req.params.id);
        const repo = AppDataSource.getRepository(User);

    
        if (req.user.role === "staff" && req.user.id !== userId) {
            return res.status(403).json({ message: "Not allowed" });
        }

        const user = await repo.findOneBy({ id: userId });
        if (!user) return res.status(404).json({ message: "User not found" });

        res.json(user);
    } catch (error) {
        res.status(500).json({ error });
    }
};
