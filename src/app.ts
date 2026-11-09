import cookieParser from 'cookie-parser';
import express from "express";
import cors from "cors";

// Get routes & load env
import { Routes } from "@/routes/index";
import errorHandler from '@/middleware/errorHandler';

// Create app
const app = express();

// List of allowed cors origins
const allowedOrigins = process.env.FRONTEND_URL?.split(";") || [ "*" ];
const allOriginsAllowed = allowedOrigins.includes("*");

// Add cors
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin) || allOriginsAllowed) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use(errorHandler);
app.use(express.json());
app.use(cookieParser());

// Add routes
Routes(app);

export default app;
