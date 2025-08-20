import express from "express";
import { signup, login, logout, updateProfile, checkAuth } from "../controllers/auth.controller.js";
import { protectRoute } from "../middlewares/auth.middleware.js";

const router = express.Router()

// signup route
router.post("/signup", signup)

// login route
router.post("/login", login)

// logout route
router.post("/logout", logout)

// profile route
router.put("/update-profile", protectRoute, updateProfile)

// route is authenticated or not
router.get("/check", protectRoute, checkAuth)

export default router;