import express from "express";
import {
  createLinkController,
  listLinksController,
  linkStatsController,
  deleteLinkController,
  redirectController,
  healthCheck,
} from "../controllers/links.controller.js";

import { validateCode } from "../middleware/validateCode.js";

const router = express.Router();

// Health Check
router.get("/healthz", healthCheck);

// API Routes
router.post("/api/links", createLinkController);
router.get("/api/links", listLinksController);
router.get("/api/links/:code", validateCode, linkStatsController);
router.delete("/api/links/:code", validateCode, deleteLinkController);

// Redirect
router.get("/:code", validateCode, redirectController);

export default router;
