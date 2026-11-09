import type { RequestHandler } from "express";
import { SignJWT } from "jose";
import bcrypt from "bcrypt";
import crypto from "crypto";

import authService, {
  getUserByEmail,
  getUserByResetToken,
  getUserByVerifyToken,
  sendVerification,
  updatePasswordById,
  updateResetTokenById,
  verifyUserById,
} from "../services/auth.service";

import { loginSchema, registerSchema } from "../schemas/auth";
import updateSchema from "@/schemas/auth/update.schema";
import resetSchema from "@/schemas/auth/reset.schema";
import verifySchema from "@/schemas/auth/verify.schema";

import buildResetEmail from "@/utils/email/templates/reset";

import { resend } from "@/utils/email/resend";

const secret = new TextEncoder().encode(process.env.JWT_SECRET!);

export const signInController: RequestHandler = async (req, res) => {
  const parseResult = loginSchema.safeParse(req.body);

  if (!parseResult.success) {
    return res.status(400).json({
      error: parseResult.error.issues[0].message,
    });
  }

  const { email, password } = parseResult.data;

  const userData = await authService.getUserByEmail(email);

  if (!userData) {
    return res.status(400).json({
      error: "INVALID_CREDENTIALS",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, userData.passwordHash);

  if (!isPasswordValid) {
    return res.status(400).json({
      error: "INVALID_CREDENTIALS",
    });
  }

  const token = await new SignJWT({
    sub: userData.id.toString(),
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(process.env.JWT_EXPIRY ?? "1d")
    .sign(secret);

  res.cookie("token", token, {
    httpOnly: true,
    secure: false,
    path: "/",
    sameSite: "lax",
  });

  return res.json({
    user: {
      id: userData.id,
      username: userData.username,
    },
  });
};

export const signUpController: RequestHandler = async (req, res) => {
  const parseResult = registerSchema.safeParse(req.body);

  if (!parseResult.success) {
    return res.status(400).json({
      error: parseResult.error.issues[0].message,
    });
  }

  const { email, password } = parseResult.data;

  const passwordHash = await bcrypt.hash(password, 12);

  const { data, error } = await authService.signUpEmail(email, passwordHash);

  const finalData = {
    id: data?.id,
    username: data?.username,
    email: data?.email,
    verified: data?.verified,
  };

  return res.status(!error ? 201 : 400).json({
    data: finalData,
    error,
  });
};

export const meController: RequestHandler = async (req, res) => {
  if (!req.user || !req.user!.id) {
    return res.status(401).json({
      error: "NOT_AUTHORIZED",
    });
  }

  const data = await authService.getUserById(req.user.id);

  const finalData = {
    id: data?.id,
    username: data?.username,
    email: data?.email,
    verified: data?.verified,
  };

  return res.json({
    data: finalData,
    success: true,
  });
};

export const updateController: RequestHandler = async (req, res) => {
  if (!req.user || !req.user!.id) {
    return res.status(401).json({
      error: "NOT_AUTHORIZED",
    });
  }

  const parseResult = updateSchema.safeParse(req.body);

  if (!parseResult.success) {
    return res.status(400).json({
      error: parseResult.error.issues[0].message,
    });
  }

  const { username } = parseResult.data;

  const result = await authService.updateUser(req.user.id, username);
  if (!result) {
    return res.status(400).json({
      success: false,
      error: "INVALID_DATA",
    });
  }

  return res.status(200).json({
    success: true,
  });
};

export const resetController: RequestHandler = async (req, res) => {
  const parseResult = resetSchema.safeParse(req.body);

  if (!parseResult.success) {
    return res.status(400).json({
      error: parseResult.error.issues[0].message,
    });
  }

  const { email, password, token } = parseResult.data;

  if (password && token) {
    const user = await getUserByResetToken(token);

    if (
      !user ||
      !user.resetTokenExpires ||
      user.resetTokenExpires <= new Date()
    ) {
      // Token is invalid or expired
      return res.status(400).json({
        success: false,
        error: "INVALID_OR_EXPIRED_TOKEN",
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    await updatePasswordById(user.id, passwordHash);

    // Password updated
    return res.status(200).json({
      success: true,
    });
  } else {
    const user = await getUserByEmail(email);

    if (!user) {
      // No user found for email (send success to avoid bad actor from finding out users)
      return res.status(200).json({
        success: true,
      });
    }

    // Create reset token & hashed reset token
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenHash = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    // Store hashed reset token in db
    await updateResetTokenById(user.id, resetTokenHash);

    // Build reset email
    const forgotLink = `${process.env.FORGOT_LINK}?token=${resetToken}&email=${email}`;

    const username = user.username ?? email;
    const resetEmail = buildResetEmail(
      !username.includes("@") ? username : username.split("@")[0],
      forgotLink,
    );

    // Send reset email
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: [email],
      subject: "Password Reset",
      html: resetEmail,
    });

    // Reset link sent
    return res.status(200).json({
      success: true,
    });
  }
};

export const verificationController: RequestHandler = async (req, res) => {
  // Get request body
  const parseResult = verifySchema.safeParse(req.body);

  if (!parseResult.success) {
    // Bad request
    return res.status(400).json({
      success: false,
    });
  }

  // No token provided, check if we can resend email
  if (!parseResult.data.verificationToken) {
    if (!parseResult.data.email) {
      // No email provided for resending
      return res.status(400).json({
        success: false,
        error: "INVALID_EMAIL",
      });
    }

    // Get user by email
    const user = await getUserByEmail(parseResult.data.email);
    if (!user || !user.id || user?.verified) {
      // Return if no user found or is verified
      return res.status(200).json({
        success: true,
      });
    }

    // Resend verification
    const username = user.username ?? parseResult.data.email.split("@")[0];
    await sendVerification(user.id, username);

    // Resend success
    return res.status(200).json({
      success: true,
    });
  }

  // Get user by verification token (does hash check)
  const user = await getUserByVerifyToken(parseResult.data.verificationToken);
  if (!user || !user.id || user?.verified) {
    return res.status(200).json({
      success: true,
    });
  }

  if (
    !user.verificationTokenExpires ||
    user.verificationTokenExpires <= new Date()
  ) {
    // No token found or given token is expired
    return res.status(400).json({
      success: false,
      error: "INVALID_TOKEN",
    });
  }

  // Verify user
  await verifyUserById(user.id);

  // Account verified
  return res.status(200).json({
    success: true,
  });
};

export const logoutController: RequestHandler = async (req, res) => {
  if (!req.user!.id) {
    return res.status(401).json({
      error: "NOT_AUTHORIZED",
    });
  }

  // clear cookies
  res.clearCookie("token");

  return res.json({
    success: true,
  });
};

export default {
  signInController,
  signUpController,
  meController,
  updateController,
  resetController,
  verificationController,
  logoutController,
};
