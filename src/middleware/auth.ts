import type { RequestHandler } from "express";

import { JWSInvalid, JWTExpired } from "jose/errors";
import { jwtVerify } from "jose";

export const AuthMiddleware: RequestHandler = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: "NOT_AUTHORIZED" });
  }

  try {
    // Get payload from token
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(process.env.JWT_SECRET),
    );

    if (typeof payload.sub !== "string") {
      return res.status(401).json({ message: "INVALID_TOKEN" });
    }

    req.user = {
      id: payload.sub,
    };

    next();
  } catch (err) {
    if (err instanceof JWSInvalid) {
      return res.status(401).json({ message: "INVALID_TOKEN" });
    }

    if (err instanceof JWTExpired) {
      return res.status(401).json({ message: "TOKEN_EXPIRED" });
    }

    return next(err);
  }
};
