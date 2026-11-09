import crypto from "crypto";

import prisma from "../db";

import buildVerificationEmail from "@/utils/email/templates/verify";
import { resend } from "@/utils/email/resend";

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: {
      email,
    },
  });
}

export async function getUserById(id: string) {
  const finalId = Number(id);

  if (!Number.isSafeInteger(finalId) || finalId <= 0) {
    return null;
  }

  return prisma.user.findUnique({
    where: {
      id: finalId,
    },
  });
}

export async function signUpEmail(email: string, password: string) {
  const existingUser = await getUserByEmail(email);

  if (existingUser) {
    return { data: null, error: "USER_ALREADY_EXISTS" };
  }

  const user = await prisma.user.create({
    data: {
      email,
      passwordHash: password,
    },
  });

  await sendVerification(user.id, email.split("@")[0]);

  return { data: user, error: null };
}

export async function updateResetTokenById(id: number, resetToken: string) {
  const resetTokenExpires = new Date(Date.now() + 15 * 60 * 1000);

  return prisma.user.update({
    where: {
      id: id,
    },
    data: {
      resetToken: resetToken,
      resetTokenExpires: resetTokenExpires,
    },
  });
}

export async function getUserByResetToken(token: string) {
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

  return prisma.user.findFirst({
    where: {
      resetToken: tokenHash,
    },
  });
}

export async function getUserByVerifyToken(token: string) {
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

  return prisma.user.findFirst({
    where: {
      verificationToken: tokenHash,
    },
  });
}

export async function updatePasswordById(id: number, passwordHash: string) {
  return prisma.user.update({
    where: {
      id: id,
    },
    data: {
      passwordHash: passwordHash,
      resetToken: null,
      resetTokenExpires: null,
    },
  });
}

export async function updateUser(
  id: string,
  username?: string,
) {
  const user = await getUserById(id);

  if (!user) return null;

  const data: any = {};

  if (username && username.length > 0) {
    data.username = username;
  }

  return prisma.user.update({
    where: {
      id: user.id,
    },
    data,
  });
}

export async function verifyUserById(id: string | number) {
  const finalId = Number(id);

  if (!Number.isSafeInteger(finalId) || finalId <= 0) {
    return null;
  }

  return prisma.user.update({
    where: {
      id: finalId,
    },
    data: {
      verificationToken: null,
      verificationTokenExpires: null,
      verified: true,
    },
  });
}

export async function sendVerification(id: string | number, username: string) {
  const finalId = Number(id);

  if (!Number.isSafeInteger(finalId) || finalId <= 0) {
    return null;
  }

  const verificationToken = crypto.randomBytes(32).toString("hex");
  const verificationTokenHash = crypto
    .createHash("sha256")
    .update(verificationToken)
    .digest("hex");

  const verificationTokenExpires = new Date(Date.now() + 15 * 60 * 1000);

  const result = await prisma.user.update({
    where: {
      id: finalId,
    },
    data: {
      verificationToken: verificationTokenHash,
      verificationTokenExpires: verificationTokenExpires,
    },
  });

  const verificationLink = `${process.env.VERIFICATION_LINK}?token=${verificationToken}`;
  const verificationEmail = buildVerificationEmail(
    !username.includes("@") ? username : username.split("@")[0],
    verificationLink,
  );

  await resend.emails.send({
    from: "onboarding@resend.dev",
    to: [result.email],
    subject: "Account Verification",
    html: verificationEmail,
  });
}

export default {
  getUserByEmail,
  getUserById,
  signUpEmail,
  getUserByResetToken,
  updateResetTokenById,
  updatePasswordById,
  updateUser,
  getUserByVerifyToken,
  verifyUserById,
  sendVerification,
};
