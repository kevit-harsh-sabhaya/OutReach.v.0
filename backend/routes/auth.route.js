import express from "express";
import * as authController from "../controllers/auth.controller.js";
import authenticate from "../middleware/auth.middleware.js";

const authRoutes = express.Router();

authRoutes.post("/login", authController.login);
authRoutes.post("/register", authController.register);
authRoutes.post("/logout", authenticate, authController.logout);
authRoutes.get("/profile", authenticate, authController.profile);
authRoutes.delete("/delete", authenticate, authController.delete1);

export default authRoutes;