import express from "express";
import { createRole, deleteRoleById, getActiveRoles, getAllRole, getAllRoles, getRoleById, updateRoleById } from "../controllers/roleController.js";
import verifyAccessToken from '../middlewares/authMiddleware.js';
import validateRequest from "../middlewares/validateRequest.js";
import { createRoleSchema, updateRoleSchema } from "../validations/roleValidation.js";
import { isAdminMiddleware } from "../middlewares/isAdminMiddleware.js";

const router = express.Router();

// Roles collection
router.post("/roles", verifyAccessToken, isAdminMiddleware, validateRequest(createRoleSchema), createRole);
router.get("/roles", verifyAccessToken, getAllRole);
router.get("/roles/pagination", verifyAccessToken, isAdminMiddleware, getAllRoles);

// Roles by ID
router.get("/roles/:roleId", verifyAccessToken, getRoleById);
router.put("/roles/:roleId", verifyAccessToken, isAdminMiddleware, validateRequest(updateRoleSchema), updateRoleById);
router.delete("/roles/:roleId", verifyAccessToken, isAdminMiddleware, deleteRoleById);

// Active roles (filter endpoint)
router.get("/roles/active", verifyAccessToken, getActiveRoles);

export default router;