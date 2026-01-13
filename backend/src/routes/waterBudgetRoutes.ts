import { Router } from "express";
import {
  daily,
  dailySummary,
  monthly,
  comparison,
  setTarget
} from "../controllers/waterBudgetController";
import { authenticate } from "../middleware/authMiddleware";

const router = Router();

router.get("/daily", authenticate, daily);
router.get("/summary", authenticate, dailySummary);
router.get("/monthly", authenticate, monthly);
router.get("/comparison", authenticate, comparison);
router.post("/set-target", authenticate, setTarget);

export default router;
