import express from "express";
import { auth, isAdmin } from "../middleware/authMiddleware.js";
import { getUsers, getUserDetails } from "../controllers/userController.js";

const router = express.Router();

router.get("/", auth, isAdmin, getUsers);
router.get("/:id", auth, getUserDetails);

export default router;
