import { Router } from "express";
import {
  dashboard,
  correlation,
  timeline,
  weeklyBudget,
  predictions
} from "../controllers/analyticsController";
import { authenticate } from "../middleware/authMiddleware";

const router = Router();

router.get("/dashboard", authenticate, dashboard);
router.get("/environmental-correlation", authenticate, correlation);
router.get("/irrigation-timeline", authenticate, timeline);
router.get("/weekly-water-budget", authenticate, weeklyBudget);
router.get("/predictions", authenticate, predictions);

export default router;
