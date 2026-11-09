import { Express } from "express";

// Routes
import ApiRoute from "./api";
import AuthRoute from "./auth";

// Export function to setup routes
export const Routes = (app: Express) => {
  console.log("Adding routes...");

  // Status
  app.use("/api", ApiRoute);

  // Auth
  app.use("/api/auth", AuthRoute);
};
