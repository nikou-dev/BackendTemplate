import Router from "express";
const router = Router();

import authController from "../controllers/auth.controller";
import { AuthMiddleware } from "../middleware/auth";
import { resetLimiter, verifyLimiter } from "@/middleware/rateLimiter";

router.post("/sign-in", authController.signInController);
router.post("/sign-up", authController.signUpController);
router.post("/logout", AuthMiddleware, authController.logoutController);
router.get("/me", AuthMiddleware, authController.meController);

router.post(
  "/verify-account",
  verifyLimiter,
  AuthMiddleware,
  authController.verificationController,
);

router.post("/reset-password", resetLimiter, authController.resetController);
router.post("/update", AuthMiddleware, authController.updateController);

export default router;
