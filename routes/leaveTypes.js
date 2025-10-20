import express from "express";
import {
  createLeaveType,
  getAllLeaveTypes,
  getLeaveTypeById,
  updateLeaveType,
  deleteLeaveType,
  getActiveLeaveTypes,
  updateStatus
} from "../controllers/leaveTypesController.js";
import validateRequest from "../middlewares/validateRequest.js";
import { createLeaveTypeSchema, updateLeaveTypeSchema } from "../validations/leaveTypesValidation.js";

const router = express.Router();

// Leave Types Collection
router.post("/leave-types", validateRequest(createLeaveTypeSchema), createLeaveType);
router.get("/leave-types", getAllLeaveTypes);

// Leave Type by UUID
router.get("/leave-types/:leaveTypeUUID", getLeaveTypeById);
router.put( "/leave-types/:leaveTypeUUID", validateRequest(updateLeaveTypeSchema), updateLeaveType);
router.patch("/leave-types/status/:leaveTypeUUID", validateRequest(updateLeaveTypeSchema), updateStatus)
router.delete("/leave-types/:leaveTypeUUID", deleteLeaveType);

// Active leave types
router.get("/leave-types/active", getActiveLeaveTypes);

export default router;