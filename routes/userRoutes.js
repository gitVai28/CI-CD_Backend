import express from "express";
import { addUser, getUsers } from "../controllers/userController.js";

const router = express.Router();

router.post("/", addUser);  // POST /api/users
router.get("/", getUsers);  // GET /api/users

export default router;
