import Router from "express";
const router = Router();

import apiController from "../controllers/api.controller";

router.get("/", apiController.Status);

export default router;
