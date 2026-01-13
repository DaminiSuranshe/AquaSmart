import { Router } from "express";
import {
  ingest,
  current,
  history,
  health
} from "../controllers/sensorController";
import { authenticate } from "../middleware/authMiddleware";

const router = Router();

router.post("/ingest", ingest); // IoT / simulator
router.get("/current", authenticate, current);
router.get("/:sensorType/history", authenticate, history);
router.get("/health", authenticate, health);

export default router;
