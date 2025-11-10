import express from "express";
const router = express.Router();
import { signup,login,logout } from "../controller/auth.controller.js";

// ✅ POST for signup
router.post("/signup", signup);

// ✅ GET is fine for simple tests
router.post("/login", login);


router.post("/logout", logout);

export default router;
