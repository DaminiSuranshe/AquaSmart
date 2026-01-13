import { Router } from "express";
import {
  systemSettings,
  updateSystem,
  cropThresholds,
  updateCrop,
  sensorThresholds,
  pumpSchedule
} from "../controllers/settingsController";
import { authenticate, authorize } from "../middleware/authMiddleware";
import { UserRole } from "../models/User";

const router = Router();

router.get("/system", authenticate, systemSettings);
router.put(
  "/system",
  authenticate,
  authorize([UserRole.ADMIN]),
  updateSystem
);

router.get("/crop-thresholds", authenticate, cropThresholds);
router.put(
  "/crop-thresholds/:cropType",
  authenticate,
  authorize([UserRole.ADMIN]),
  updateCrop
);

router.get("/sensor-thresholds", authenticate, sensorThresholds);
router.get("/pump-schedule", authenticate, pumpSchedule);

export default router;
