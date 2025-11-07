import express from "express";
const router = express.Router();
import { signup } from "../controller/auth.controller.js";

// ✅ POST for signup
router.post("/signup", signup);

// ✅ GET is fine for simple tests
router.get("/login", (req, res) => {
    res.send("login endpoint");
});

router.get("/logout", (req, res) => {
    res.send("logout endpoint");
});

export default router;
