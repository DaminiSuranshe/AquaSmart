import { Router } from "express";
import {
  monthly,
  custom,
  exportReport
} from "../controllers/reportController";
import { authenticate } from "../middleware/authMiddleware";

const router = Router();

router.get("/monthly", authenticate, monthly);
router.get("/custom", authenticate, custom);
router.get("/export/:format", authenticate, exportReport);

export default router;
