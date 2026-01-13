import { Router } from "express";
import {
  currentStatus,
  manualTrigger,
  stop,
  history
} from "../controllers/irrigationController";
import { authenticate } from "../middleware/authMiddleware";

const router = Router();

router.get("/current-status", authenticate, currentStatus);
router.post("/manual-trigger", authenticate, manualTrigger);
router.post("/stop", authenticate, stop);
router.get("/history", authenticate, history);

export default router;
