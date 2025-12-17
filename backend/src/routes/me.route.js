import express from "express";
import { protectRoute } from "../middlewares/auth.middlewares.js";
import { getProfile, updateProfile } from "../controllers/me.controller.js";

/*Quản lý thông tin cá nhân */
const router = express.Router();
router.use(protectRoute);
// === Profile & Preferences ===
/**
 * @route   GET /api/me
 * @desc    Lấy thông tin profile của user đang đăng nhập
 */
router.get("/", getProfile);
/**
 * @route   PUT /api/me
 * @desc    Cập nhật profile (fullName, bio, avatar)
 */
router.put("/", updateProfile);

export default router;
